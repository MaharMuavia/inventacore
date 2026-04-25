import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import {
  Briefcase,
  Check,
  FileText,
  Globe,
  GraduationCap,
  MessageSquare,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Student Scholarship & Career Support | InventaCore',
  },
  description:
    'Dedicated support for students, including scholarship guidance, internship preparation, portfolio reviews, mentorship, and a European scholarships tracker.',
  alternates: {
    canonical: `${siteConfig.url}/students`,
  },
  openGraph: {
    title: 'Student Scholarship & Career Support | InventaCore',
    description:
      'Dedicated support for students, including scholarship guidance, internship preparation, portfolio reviews, mentorship, and a European scholarships tracker.',
    url: `${siteConfig.url}/students`,
    siteName: siteConfig.name,
    type: 'website',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'InventaCore Student Support',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Student Scholarship & Career Support | InventaCore',
    description:
      'Dedicated support for students, including scholarship guidance, internship preparation, portfolio reviews, mentorship, and a European scholarships tracker.',
  },
};

type StudentSupportHighlight = {
  icon: ReactNode;
  title: string;
  description: string;
  href?: string;
};

const studentSupportHighlights: StudentSupportHighlight[] = [
  {
    icon: <GraduationCap className="h-6 w-6" />,
    title: 'Scholarship Guidance',
    description:
      'Shortlist opportunities and strengthen applications with project-ready storytelling.',
  },
  {
    icon: <Briefcase className="h-6 w-6" />,
    title: 'Internship Pathways',
    description:
      'Prepare for internships, placements, and entry roles with practical guidance.',
  },
  {
    icon: <FileText className="h-6 w-6" />,
    title: 'Portfolio Reviews',
    description:
      'Refine resumes, GitHub profiles, case studies, and final-year project decks.',
  },
  {
    icon: <MessageSquare className="h-6 w-6" />,
    title: 'Mentorship Sessions',
    description:
      'Get feedback from builders working on AI, data, and web products.',
  },
  {
    icon: <Globe className="h-6 w-6" />,
    title: 'European Scholarships Tracker',
    description:
      'Explore curated European university opportunities and verify every deadline on the official source before applying.',
    href: '/european-scholarships',
  },
];

const studentSupportTags = [
  'University students',
  'Final-year projects',
  'Fresh graduates',
  'Research portfolios',
];

const studentSupportChecklist = [
  'Scholarship application guidance and document review',
  'Internship readiness and interview preparation',
  'Project, portfolio, and CV polishing',
  'Mentorship for AI, data, and web development paths',
];

export default function StudentsPage() {
  return (
    <>
      <section className="relative overflow-hidden py-14 sm:py-20 md:py-28">
        <div className="absolute inset-0 z-[-1]">
          <div className="absolute inset-0 bg-background" />
          <div
            className="absolute bottom-0 left-1/2 top-0 w-full max-w-[100vw] -translate-x-1/2 rounded-full"
            style={{
              background:
                'radial-gradient(circle at center, hsl(var(--primary) / 0.09), transparent 42%)',
            }}
          />
        </div>
        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <Badge
              variant="secondary"
              className="px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em]"
            >
              For Students
            </Badge>
            <h1 className="mt-4 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Student Growth & Scholarship Guidance
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg md:text-xl">
              InventaCore helps students turn academic effort into practical
              next steps with scholarship support, internship preparation,
              portfolio reviews, and mentorship that feels hands-on and useful.
            </p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="/free-consultation">Talk to Our Team</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
                <Link href="/european-scholarships">View Scholarship Tracker</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div className="rounded-2xl border border-border/70 bg-card/80 p-6 shadow-2xl shadow-primary/10 sm:p-8">
              <Badge
                variant="secondary"
                className="px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em]"
              >
                What We Help With
              </Badge>
              <h2 className="mt-4 font-headline text-2xl font-bold sm:text-3xl">
                Practical support for your next academic move
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
                We help with the parts of student life that need structure,
                clarity, and a strong presentation. That can mean preparing a
                stronger application, polishing a final-year project, or
                deciding which path to take next.
              </p>

              <ul className="mt-6 space-y-3">
                {studentSupportChecklist.map(item => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {studentSupportTags.map(tag => (
                  <Badge key={tag} variant="outline" className="px-3 py-1">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {studentSupportHighlights.map(item => (
                <Card
                  key={item.title}
                  className="h-full border-border/70 bg-background/80 shadow-md transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
                >
                  <CardHeader className="space-y-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                      {item.icon}
                    </div>
                    <CardTitle className="text-xl">{item.title}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-sm text-muted-foreground">
                      Built to help students move forward with the same
                      strategic, practical approach InventaCore uses for client
                      work.
                    </p>
                  </CardContent>
                  {item.href && (
                    <CardFooter className="pt-0">
                      <Button asChild variant="outline" size="sm" className="w-full">
                        <Link href={item.href}>Open tracker</Link>
                      </Button>
                    </CardFooter>
                  )}
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary/30 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="rounded-2xl border border-border/70 bg-card/85 p-6 shadow-xl shadow-primary/10 sm:p-8 md:p-10">
            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <Badge
                  variant="secondary"
                  className="px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em]"
                >
                  Next Step
                </Badge>
                <h2 className="mt-4 font-headline text-2xl font-bold sm:text-3xl">
                  Want a student-specific roadmap?
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                  Use this page as a starting point, then reach out when you are
                  ready for tailored feedback on scholarships, internships, or
                  project planning.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Button asChild size="lg" className="w-full">
                  <Link href="/free-consultation">Book Free Consultation</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="w-full">
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
