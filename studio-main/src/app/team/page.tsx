import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Github, Globe, Linkedin } from 'lucide-react';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const metadata: Metadata = {
  title: {
    absolute: 'AI & Data Engineering Team | InventaCore AI',
  },
  description:
    'Meet the dedicated team of AI engineers, data scientists, and technology professionals behind InventaCore AI.',
  alternates: {
    canonical: `${siteConfig.url}/team`,
  },
  openGraph: {
    title: 'AI & Data Engineering Team | InventaCore AI',
    description:
      'Meet the dedicated team of AI engineers, data scientists, and technology professionals behind InventaCore AI.',
    url: `${siteConfig.url}/team`,
    siteName: siteConfig.name,
    type: 'website',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'InventaCore AI Team',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI & Data Engineering Team | InventaCore AI',
    description:
      'Meet the dedicated team of AI engineers, data scientists, and technology professionals behind InventaCore AI.',
  },
};

const founder = {
  name: 'Muhammad Muavia',
  title: 'Founder & Lead AI Engineer',
  bio: "Muhammad Muavia is the Founder of InventaCore AI and leads the company's AI architecture and software engineering initiatives. With expertise in Machine Learning, Data Systems, and LLM-based applications, he focuses on building scalable, production-ready AI solutions for startups, enterprises, and international clients.",
  skills: [
    'AI Architecture',
    'Machine Learning',
    'LLM & RAG Systems',
    'Python & TypeScript',
    'System Design',
  ],
  image: PlaceHolderImages.find(i => i.id === 'team-muhammad-muavia'),
  linkedin: 'https://www.linkedin.com/in/maharmuavia',
  github: 'https://github.com/MaharMuavia',
  website: 'https://www.muhammadmuavia.me/',
};

const teamMembers = [
  {
    name: 'Mr. Imran Shah Kazmi',
    role: 'Senior Data Scientist',
    bio: 'Imran Shah Kazmi specializes in advanced data analysis and predictive modeling. He focuses on transforming complex datasets into actionable insights and high-performance machine learning systems.',
    skills: [
      'Data Analytics',
      'Predictive Modeling',
      'Feature Engineering',
      'Statistical Analysis',
    ],
    image: PlaceHolderImages.find(i => i.id === 'team-imran-shah-kazmi'),
  },
  {
    name: 'Dr. Faisal Shabbir',
    role: 'Senior Data Scientist',
    bio: 'Dr. Fiasal Shabbir brings a research-driven approach to data science, combining rigorous statistical analysis, predictive modeling, and business insight to turn complex datasets into clear, decision-ready intelligence.',
    skills: [
      'Advanced Analytics',
      'Predictive Modeling',
      'Statistical Research',
      'Machine Learning',
    ],
    image: {
      id: 'team-dr-fiasal-shabbir',
      description: 'Profile photo of Dr. Fiasal Shabbir, senior data scientist.',
      imageUrl:
        'https://idvxgezfhhhosycrotcy.supabase.co/storage/v1/object/public/uploads/faisal.jpeg',
      imageHint: 'male professional portrait',
    },
  },
  {
    name: 'Ms. Tayyaba Shehezad',
    role: 'Machine Learning Engineer',
    bio: 'Tayyaba Shehezad works on designing and optimizing machine learning models, ensuring accuracy, scalability, and real-world impact across multiple industry use cases.',
    skills: [
      'Model Optimization',
      'Classification & Regression',
      'Deep Learning',
      'Scikit-learn',
    ],
    image: {
      id: 'team-tayyaba-shehezad',
      description: 'Profile photo of Tayyaba Shehezad.',
      imageUrl:
        'https://idvxgezfhhhosycrotcy.supabase.co/storage/v1/object/public/uploads/tayyaba%20shehzad.jpeg',
      imageHint: 'woman professional portrait',
    },
  },
  {
    name: 'Hasnain Ali',
    role: 'AI Systems Engineer',
    bio: 'Hasnain Ali focuses on AI integrations, LLM-based systems, and intelligent automation workflows. He helps bridge AI technologies with scalable deployment solutions.',
    skills: ['LLM Integration', 'API Development', 'FastAPI', 'AI Automation'],
    image: null,
  },
  {
    name: 'Muhammad Hassan Raza',
    role: 'AI Engineer',
    bio: 'Muhammad Hassan Raza focuses on practical AI engineering, building and integrating LLM-powered features, automation workflows, and data-driven tools that can be deployed reliably in real products.',
    skills: ['AI Engineering', 'LLM Integration', 'Automation', 'Python'],
    image: {
      id: 'team-muhammad-hassan-raza',
      description: 'Profile photo of Muhammad Hassan Raza.',
      imageUrl:
        'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=512&q=80',
      imageHint: 'male professional portrait',
    },
  },
  {
    name: 'Muhammad Fahad',
    role: 'Web App Developer',
    bio: 'Muhammad Fahad develops performant web applications, focusing on clean user interfaces, responsive layouts, and smooth integrations across the stack.',
    skills: ['Next.js', 'React', 'TypeScript', 'UI Implementation'],
    image: null,
  },
  {
    name: 'M. Shahan Subhani',
    role: 'Full Stack & AI Solutions Developer',
    bio: 'Shahan Subhani contributes to both frontend and backend AI systems, ensuring seamless user experience and robust infrastructure for data-driven applications.',
    skills: [
      'Frontend Development',
      'Backend APIs',
      'Cloud Deployment',
      'System Integration',
    ],
    image: null,
  },
  {
    name: 'M Abdullah Bin Shakil',
    role: 'Web Developer',
    bio: 'M Abdullah Bin Shakil develops responsive and user-friendly web interfaces, focusing on clean design, performance, and reliable frontend implementation.',
    skills: [
      'Frontend Development',
      'Responsive Design',
      'JavaScript',
      'HTML/CSS',
    ],
    image: null,
  },
  {
    name: 'Umar Ahmad',
    role: 'Full Stack Developer',
    bio: 'Umar Ahmad builds end-to-end web applications across frontend and backend, with a focus on reliable APIs, responsive interfaces, and scalable architecture.',
    skills: [
      'Frontend Development',
      'Backend Development',
      'API Integration',
      'Database Design',
    ],
    image: {
      id: 'team-umar-ahmad',
      description: 'Profile photo of Umar Ahmad.',
      imageUrl:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=512&q=80',
      imageHint: 'male professional portrait',
    },
  },
];

const expertiseBadges = [
  'AI & Machine Learning',
  'Data Analysis',
  'LLM-Based Systems',
  'Cloud Deployment',
  'Research-Driven Solutions',
];

const teamSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'InventaCore Team',
  itemListElement: [
    {
      '@type': 'Person',
      name: 'Muhammad Muavia',
      jobTitle: 'Founder & Lead Data Scientist',
      worksFor: { '@type': 'Organization', name: 'InventaCore' },
      knowsAbout: ['Machine Learning', 'Data Science', 'AI', 'LLM Systems', 'Python'],
    },
    {
      '@type': 'Person',
      name: 'Imran Shah Kazmi',
      jobTitle: 'Senior Data Scientist',
      worksFor: { '@type': 'Organization', name: 'InventaCore' },
      knowsAbout: ['Data Analytics', 'Predictive Modeling', 'Feature Engineering'],
    },
    {
      '@type': 'Person',
      name: 'Dr. Fiasal Shabbir',
      jobTitle: 'Senior Data Scientist',
      worksFor: { '@type': 'Organization', name: 'InventaCore' },
      knowsAbout: ['Advanced Analytics', 'Predictive Modeling', 'Statistical Research'],
    },
    {
      '@type': 'Person',
      name: 'Tayyaba Shehezad',
      jobTitle: 'Machine Learning Engineer',
      worksFor: { '@type': 'Organization', name: 'InventaCore' },
      knowsAbout: ['Model Optimization', 'Deep Learning', 'Scikit-learn'],
    },
    {
      '@type': 'Person',
      name: 'Hasnain Ali',
      jobTitle: 'AI Systems Engineer',
      worksFor: { '@type': 'Organization', name: 'InventaCore' },
      knowsAbout: ['LLM Integration', 'API Development', 'FastAPI', 'AI Automation'],
    },
    {
      '@type': 'Person',
      name: 'Muhammad Hassan Raza',
      jobTitle: 'AI Engineer',
      worksFor: { '@type': 'Organization', name: 'InventaCore' },
      knowsAbout: ['AI Engineering', 'LLM Integration', 'Automation', 'Python'],
    },
    {
      '@type': 'Person',
      name: 'Muhammad Fahad',
      jobTitle: 'Web App Developer',
      worksFor: { '@type': 'Organization', name: 'InventaCore' },
      knowsAbout: ['Next.js', 'React', 'TypeScript', 'UI Implementation'],
    },
    {
      '@type': 'Person',
      name: 'M. Shahan Subhani',
      jobTitle: 'Full Stack & AI Solutions Developer',
      worksFor: { '@type': 'Organization', name: 'InventaCore' },
      knowsAbout: ['Frontend Development', 'Backend APIs', 'Cloud Deployment'],
    },
    {
      '@type': 'Person',
      name: 'M Abdullah Bin Shakil',
      jobTitle: 'Web Developer',
      worksFor: { '@type': 'Organization', name: 'InventaCore' },
      knowsAbout: ['Frontend Development', 'JavaScript', 'HTML', 'CSS'],
    },
    {
      '@type': 'Person',
      name: 'Umar Ahmad',
      jobTitle: 'Full Stack Developer',
      worksFor: { '@type': 'Organization', name: 'InventaCore' },
      knowsAbout: ['Frontend Development', 'Backend Development', 'API Integration'],
    },
  ],
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
    { '@type': 'ListItem', position: 2, name: 'Team', item: `${siteConfig.url}/team` },
  ],
};

export default function TeamPage() {
  return (
    <>
      <SchemaMarkup
        schemas={[
          { id: 'team-schema', schema: teamSchema },
          { id: 'breadcrumb-schema-team', schema: breadcrumbSchema },
        ]}
      />
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden py-14 sm:py-20 md:py-32">
        <div className="absolute inset-0 z-[-1]">
          <div className="absolute inset-0 bg-background" />
          <div
            className="team-hero-glow absolute bottom-0 left-1/2 top-0 w-full max-w-[100vw] -translate-x-1/2 animate-pulse-gradient rounded-full"
          />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <h1 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Meet the Team Behind InventaCore
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg md:text-xl">
            A dedicated team of AI engineers, data scientists, and technology
            professionals building intelligent and scalable solutions.
          </p>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl rounded-xl border-2 border-primary/50 bg-card/50 p-5 shadow-2xl shadow-primary/10 sm:p-6 md:p-8">
            <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-3 md:gap-8">
              <div className="flex justify-center md:col-span-1">
                {founder.image && (
                  <Image
                    src={founder.image.imageUrl}
                    alt={founder.name}
                    width={180}
                    height={180}
                    unoptimized
                    priority
                    sizes="(max-width: 768px) 144px, 180px"
                    className="h-36 w-36 rounded-full border-4 border-primary object-cover sm:h-44 sm:w-44"
                    data-ai-hint={founder.image.imageHint}
                  />
                )}
              </div>
              <div className="md:col-span-2">
                <h2 className="font-headline text-2xl font-bold sm:text-3xl">
                  {founder.name}
                </h2>
                <p className="mt-1 text-lg font-medium text-primary">
                  {founder.title}
                </p>
                <p className="mt-4 text-sm text-muted-foreground sm:text-base">
                  {founder.bio}
                </p>
                <div className="mt-6">
                  <h4 className="font-semibold text-foreground">Core Skills:</h4>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {founder.skills.map(skill => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="mt-6 flex space-x-4">
                  <Link
                    href={founder.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Linkedin className="h-6 w-6" />
                  </Link>
                  <Link
                    href={founder.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Github className="h-6 w-6" />
                  </Link>
                  <Link
                    href={founder.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground transition-colors hover:text-primary"
                    aria-label={`${founder.name} personal website`}
                  >
                    <Globe className="h-6 w-6" />
                  </Link>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  Website:{' '}
                  <Link
                    href={founder.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {founder.website}
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Members Section */}
      <section className="bg-secondary/30 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {teamMembers.map(member => (
              <div
                key={member.name}
                className="flex h-full flex-col rounded-lg border bg-card p-5 text-center shadow-md transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10 sm:p-6"
              >
                {member.image && (
                  <div className="mb-4">
                    <Image
                      src={member.image.imageUrl}
                      alt={member.name}
                      width={128}
                      height={128}
                      unoptimized
                      loading="lazy"
                      sizes="128px"
                      className="mx-auto rounded-full border-2 border-border object-cover"
                      data-ai-hint={member.image.imageHint}
                    />
                  </div>
                )}
                <h3 className="text-xl font-bold">{member.name}</h3>
                <p className="text-md text-primary">{member.role}</p>
                <p className="mt-3 flex-grow text-sm text-muted-foreground">
                  {member.bio}
                </p>
                <div className="mt-4">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Core Skills
                  </h4>
                  <div className="mt-2 flex flex-wrap justify-center gap-2">
                    {member.skills.map(skill => (
                      <Badge key={skill} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collective Expertise Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-2xl font-bold sm:text-3xl">
            Our Collective Expertise
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
            InventaCore brings together expertise in data analysis, machine
            learning, AI systems, and scalable technology solutions. Our
            collaborative approach ensures innovative, reliable, and efficient
            outcomes for every project.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {expertiseBadges.map(expertise => (
              <Badge key={expertise} variant="secondary" className="px-4 py-2 text-sm sm:text-base">
                {expertise}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-secondary/30 py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-2xl font-bold sm:text-3xl">
            Ready to Build Intelligent Solutions with Our Team?
          </h2>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/free-consultation">Get Free Consultation</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
