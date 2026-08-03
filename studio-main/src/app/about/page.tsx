import { Metadata } from 'next';
import {
  BrainCircuit,
  Briefcase,
  Cpu,
  FastForward,
  Check,
  UploadCloud,
  Sigma,
  Zap,
  MapPin,
  Lock,
  Bot,
  Scaling,
  Wrench,
  Search,
  CheckCircle2,
  Activity,
  ShieldCheck,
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
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'About InventaCore AI | AI and Software Engineering Company',
  },
  description:
    'InventaCore AI is a Pakistan-based AI and software engineering company that designs and builds intelligent products, automation systems, data platforms, and custom software for startups and organizations.',
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
  openGraph: {
    title: 'About InventaCore AI | AI and Software Engineering Company',
    description:
      'InventaCore AI is a Pakistan-based AI and software engineering company that designs and builds intelligent products, automation systems, data platforms, and custom software for startups and organizations.',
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
    title: 'About InventaCore AI | AI and Software Engineering Company',
    description:
      'InventaCore AI is a Pakistan-based AI and software engineering company that designs and builds intelligent products, automation systems, data platforms, and custom software for startups and organizations.',
  },
};

const engineeringPrinciples = [
  {
    icon: <Lock className="h-6 w-6 text-primary" />,
    title: 'Secure by Design',
    description: 'Data protection, access controls, and secure architecture from day one.',
  },
  {
    icon: <ShieldCheck className="h-6 w-6 text-primary" />,
    title: 'Human Oversight',
    description: 'Human-in-the-loop workflows for critical decision points and compliance.',
  },
  {
    icon: <Cpu className="h-6 w-6 text-primary" />,
    title: 'Measurable Outcomes',
    description: 'Engineering solutions tied directly to operational efficiency and business targets.',
  },
  {
    icon: <Briefcase className="h-6 w-6 text-primary" />,
    title: 'Maintainable Systems',
    description: 'Clean, modular code and clear technical documentation for long-term viability.',
  },
  {
    icon: <FastForward className="h-6 w-6 text-primary" />,
    title: 'Transparent Delivery',
    description: 'Milestones, sprint updates, and clear technical communication throughout.',
  },
  {
    icon: <Scaling className="h-6 w-6 text-primary" />,
    title: 'Responsible Use of AI',
    description: 'Ethical model deployment, risk management, and rigorous evaluation.',
  },
  {
    icon: <CheckCircle2 className="h-6 w-6 text-primary" />,
    title: 'Data Privacy',
    description: 'Strict confidentiality practices and client data isolation.',
  },
  {
    icon: <Activity className="h-6 w-6 text-primary" />,
    title: 'Production Monitoring',
    description: 'Monitoring, latency evaluation, and model-performance tracking options are available where required by the project.',
  },
];

const coreCapabilities = [
  {
    title: 'AI Agents',
    description: 'Autonomous and semi-autonomous tool-using agents for business workflows.',
  },
  {
    title: 'Generative AI Applications',
    description: 'Custom LLM integration, enterprise search, and RAG architectures.',
  },
  {
    title: 'LLM-Powered Systems',
    description: 'Domain-tailored prompt engineering, evaluation workflows, and fine-tuning where justified by project requirements and available data.',
  },
  {
    title: 'Machine Learning Products',
    description: 'Predictive modeling, classification, forecasting, and anomaly detection.',
  },
  {
    title: 'Data Engineering',
    description: 'ETL/ELT pipelines, data warehousing, and scalable analytics infrastructure.',
  },
  {
    title: 'Analytics Platforms',
    description: 'Executive dashboards, operational telemetry, and reporting platforms.',
  },
  {
    title: 'AI Automation',
    description: 'Intelligent process automation reducing manual data operations.',
  },
  {
    title: 'Custom Software',
    description: 'Cloud-native web applications, APIs, and scalable full-stack products.',
  },
];

const howWeWorkSteps = [
  { step: '1', title: 'Discovery', description: 'Understanding business context, goals, and technical requirements.' },
  { step: '2', title: 'Technical Assessment', description: 'Auditing data readiness, system constraints, and model feasibility.' },
  { step: '3', title: 'Architecture', description: 'Designing secure, scalable data & AI system blueprints.' },
  { step: '4', title: 'Prototype', description: 'Validating capabilities and core user flows with a proof of concept.' },
  { step: '5', title: 'Product Development', description: 'Building modular applications, integrations, and data pipelines.' },
  { step: '6', title: 'Testing', description: 'Testing and delivery practices are selected according to project risk, architecture, and operational requirements.' },
  { step: '7', title: 'Deployment', description: 'Configuring cloud hosting, access controls, and CI/CD pipelines.' },
  { step: '8', title: 'Support & Iteration', description: 'Post-launch monitoring, optimization, and feature evolution.' },
];

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About InventaCore AI',
  url: 'https://inventacore.org/about',
  description:
    'InventaCore AI (INVENTACORE AI PRIVATE LIMITED) is a professional AI software development company based in Islamabad, Pakistan, serving startups, businesses, enterprise teams, and research organizations.',
  mainEntity: {
    '@type': 'Organization',
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    foundingLocation: 'Islamabad, Pakistan',
    areaServed: ['PK', 'International'],
    description: siteConfig.description,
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
            Building Practical AI Systems for Real Organizations
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground md:text-xl">
            InventaCore AI is a Pakistan-based AI and software engineering company that designs and builds intelligent products, automation systems, data platforms, and custom software for startups and organizations.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3 text-sm font-medium text-primary">
            <MapPin className="h-4 w-4" />
            <span>Headquartered in Islamabad, Pakistan • Remote-first project delivery</span>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <Badge variant="secondary" className="mb-3">Who We Are</Badge>
          <h2 className="font-headline text-3xl font-bold">Engineered for Measurable Value</h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Operating as {siteConfig.legalName}, InventaCore AI is a registered technology company based in Islamabad, Pakistan. Our remote-first delivery model allows us to collaborate with organizations in Pakistan and international markets to convert complex business challenges into custom software and AI applications.
          </p>
        </div>
      </section>

      {/* What We Build */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <Badge variant="secondary" className="mb-3">What We Build</Badge>
            <h2 className="font-headline text-3xl font-bold">Core Engineering Capabilities</h2>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreCapabilities.map((item) => (
              <Card key={item.title} className="h-full">
                <CardHeader>
                  <CardTitle className="text-xl font-bold">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <Badge variant="secondary" className="mb-3">How We Work</Badge>
            <h2 className="font-headline text-3xl font-bold">Engineering Process</h2>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {howWeWorkSteps.map((s) => (
              <Card key={s.step} className="relative overflow-hidden">
                <CardHeader>
                  <span className="text-3xl font-extrabold text-primary/40 mb-1">{s.step}</span>
                  <CardTitle className="text-lg font-bold">{s.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground leading-relaxed">{s.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Principles */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <Badge variant="secondary" className="mb-3">Engineering Principles</Badge>
            <h2 className="font-headline text-3xl font-bold">How We Approach Delivery</h2>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {engineeringPrinciples.map((item) => (
              <Card key={item.title} className="text-left">
                <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                  <div className="p-2 rounded-lg bg-primary/10">
                    {item.icon}
                  </div>
                  <CardTitle className="text-base font-bold">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Security, NDAs & IP Ownership */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card className="border border-border/80">
            <CardHeader className="flex flex-row items-center gap-3">
              <div className="p-3 rounded-full bg-primary/10 text-primary">
                <Lock className="h-6 w-6" />
              </div>
              <div>
                <CardTitle className="text-xl font-bold">Confidentiality &amp; Deliverables</CardTitle>
                <CardDescription className="text-xs">Contractual &amp; Security Standards</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground leading-relaxed">
              <p>
                Mutual NDAs are available when confidential technical, commercial, or data-related information needs to be shared.
              </p>
              <p>
                Ownership of custom project deliverables is defined in the signed agreement. Third-party libraries, foundation models, external APIs, cloud services, datasets, open-source components, and pre-existing intellectual property remain subject to their respective licences and terms.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Secondary Talent Development Note */}
      <section className="py-12 bg-secondary/10 border-t border-border/40">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <Badge variant="outline" className="mb-2">Talent Development Initiative</Badge>
          <h3 className="font-headline text-lg font-bold">Supporting Emerging Engineering Talent</h3>
          <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
            Alongside our commercial work, InventaCore AI supports emerging technology talent through structured internships, mentorship, and supervised practical experience.
          </p>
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
              <Link href="/contact">Discuss Your Project</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
