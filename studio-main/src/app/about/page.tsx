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
    absolute: 'About InventaCore | AI & Data Science Team',
  },
  description:
    'Meet the team behind InventaCore. We are AI and data science specialists helping startups and businesses build intelligent solutions.',
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
  openGraph: {
    title: 'About InventaCore | AI & Data Science Team',
    description:
      'Meet the team behind InventaCore. We are AI and data science specialists helping startups and businesses build intelligent solutions.',
    url: `${siteConfig.url}/about`,
    siteName: siteConfig.name,
    type: 'website',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'About InventaCore',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About InventaCore | AI & Data Science Team',
    description:
      'Meet the team behind InventaCore. We are AI and data science specialists helping startups and businesses build intelligent solutions.',
  },
};

const differentiators = [
  {
    icon: <Wrench className="h-8 w-8" />,
    title: 'Industry-Standard AI Tools',
  },
  {
    icon: <Briefcase className="h-8 w-8" />,
    title: 'Research-Based Approach',
  },
  {
    icon: <Cpu className="h-8 w-8" />,
    title: 'Business-Focused Insights',
  },
  {
    icon: <Check className="h-8 w-8" />,
    title: 'Clean & Explainable Models',
  },
  {
    icon: <FastForward className="h-8 w-8" />,
    title: 'End-to-End Ownership',
  },
  {
    icon: <Scaling className="h-8 w-8" />,
    title: 'Ethical & Responsible AI',
  },
];

const expertise = [
  {
    icon: <DatabaseZap className="h-10 w-10 text-primary" />,
    title: 'Data Analysis & EDA',
    details: [
      'Data cleaning & preparation',
      'Exploratory analysis',
      'Interactive dashboards',
      'Insight-driven reporting',
    ],
  },
  {
    icon: <BrainCircuit className="h-10 w-10 text-primary" />,
    title: 'Machine Learning Models',
    details: [
      'Predictive modeling',
      'Classification & forecasting',
      'Model evaluation',
      'Deployment-ready solutions',
    ],
  },
  {
    icon: <BotMessageSquare className="h-10 w-10 text-primary" />,
    title: 'AI / LLM-Based Tools',
    details: [
      'AI chatbots',
      'Auto-EDA systems',
      'LLM integrations',
      'AI agents & assistants',
    ],
  },
];

const techStack = [
  'Python',
  'Pandas',
  'NumPy',
  'Scikit-learn',
  'TensorFlow',
  'PyTorch',
  'FastAPI',
  'Docker',
  'OpenAI',
  'LangChain',
  'Power BI',
  'Streamlit',
  'AWS',
  'Firebase',
];

const processSteps = [
  { icon: <UploadCloud className="h-8 w-8" />, name: 'Understand Problem' },
  { icon: <LogoIcon className="h-8 w-8" />, name: 'Analyze Data' },
  { icon: <Sigma className="h-8 w-8" />, name: 'Build Models' },
  { icon: <Zap className="h-8 w-8" />, name: 'Deploy & Integrate' },
  { icon: <Wrench className="h-8 w-8" />, name: 'Optimize & Support' },
];

const teamHighlights = [
  {
    name: 'Muhammad Muavia',
    role: 'Founder & Lead Data Scientist',
    focus:
      "Leads AI strategy, LLM systems, and analytics delivery for students, startups, and businesses.",
  },
  {
    name: 'Imran Shah Kazmi',
    role: 'Senior Data Scientist',
    focus:
      'Transforms complex datasets into predictive models and actionable insights.',
  },
  {
    name: 'Tayyaba Shehezad',
    role: 'Machine Learning Engineer',
    focus:
      'Builds and optimizes ML pipelines to ensure accuracy, robustness, and scalability.',
  },
  {
    name: 'Hasnain Ali',
    role: 'AI Systems Engineer',
    focus:
      'Ships AI integrations and automation workflows that scale in production environments.',
  },
];

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About InventaCore',
  url: 'https://inventacore.org/about',
  description:
    'InventaCore is a modern AI and Data Science company based in Islamabad, Pakistan, focused on solving real-world problems through data analysis, machine learning, and AI-powered tools.',
  mainEntity: {
    '@type': 'Organization',
    name: 'InventaCore',
    foundingLocation: 'Islamabad, Pakistan',
    areaServed: 'Worldwide',
    mission:
      'To empower individuals and organizations by converting complex data into clear insights and intelligent systems using modern AI technologies.',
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
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Building Intelligent Solutions from Data
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground md:text-xl">
            InventaCore is an AI & Data Science company helping students,
            startups, and businesses transform data into insights, predictions,
            and intelligent systems.
          </p>
          <div className="mt-4 flex items-center justify-center gap-3 text-sm font-medium text-primary">
            <MapPin className="h-4 w-4" />
            <span>Based in Islamabad, Pakistan • Serving clients worldwide</span>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl font-bold">Who We Are</h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            InventaCore is a modern, research-driven AI and Data Science company
            focused on solving real-world problems through data analysis,
            machine learning, and AI-powered tools. We work remotely with
            clients worldwide, delivering custom-built solutions that are
            scalable, explainable, and business-focused.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>🎯 Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  To empower individuals and organizations by converting complex
                  data into clear insights and intelligent systems using modern
                  AI technologies.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>🌍 Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  To become a globally trusted AI solutions provider and evolve
                  into a full-scale AI product and SaaS platform.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="max-w-3xl mx-auto bg-secondary/30">
            <CardHeader className="flex flex-row items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <CardTitle>Our Location</CardTitle>
                <CardDescription>Local presence, global delivery</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              <p>
                We are headquartered in <strong>Islamabad, Pakistan</strong> and operate
                remotely with clients across North America, Europe, and the Middle East.
                Our distributed team ensures responsive collaboration regardless of time zone.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl font-bold">
            What Makes InventaCore Different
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

      {/* Our Expertise */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold">Our Expertise</h2>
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
                  <ul className="space-y-2">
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
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {techStack.map(tech => (
              <Badge key={tech} variant="secondary" className="px-4 py-2 text-sm">
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Working Approach */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold">
              Our Working Approach
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
            {processSteps.map(step => (
              <div key={step.name} className="flex flex-col items-center text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-primary bg-background shadow-lg text-primary">
                  {step.icon}
                </div>
                <h3 className="mt-4 font-semibold">{step.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Snapshot */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl font-bold">Meet the Team</h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            A multidisciplinary crew of AI engineers, data scientists, and builders crafting
            solutions from Islamabad for partners around the world.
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
              <Link href="/team">See the full team</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Future Roadmap */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <Card className="max-w-3xl mx-auto p-6 bg-secondary/50">
            <h2 className="font-headline text-3xl font-bold">Future Roadmap</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              InventaCore is actively working toward launching AI-powered
              platforms, including automated data analysis tools and
              intelligent analytics assistants.
            </p>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl font-bold">
            Ready to build something intelligent with us?
          </h2>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/free-consultation">Get Free Consultation</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/portfolio">View Portfolio</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
