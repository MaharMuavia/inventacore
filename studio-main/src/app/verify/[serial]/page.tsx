import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AlertTriangle,
  BadgeCheck,
  CalendarDays,
  CalendarRange,
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  GraduationCap,
  Hash,
  Route,
  ShieldCheck,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { siteConfig } from '@/lib/site';
import {
  allSerials,
  getCertificate,
  type CertificateProject,
} from '@/lib/certificates';

interface PageProps {
  params: Promise<{ serial: string }>;
}

export function generateStaticParams() {
  return allSerials().map(serial => ({ serial }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { serial } = await params;
  const cert = getCertificate(serial);

  const title = cert
    ? `Verified: ${cert.name} | InventaCore AI`
    : `Certificate not found | InventaCore AI`;

  return {
    title: { absolute: title },
    description: cert
      ? `Official InventaCore AI internship certificate for ${cert.name}. Serial ${cert.serial}.`
      : 'This certificate serial could not be found.',
    // Unlisted — reachable by link/QR only, never indexed.
    robots: {
      index: false,
      follow: false,
      googleBot: { index: false, follow: false },
    },
  };
}

function MetaItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
        {icon}
      </span>
      <div className="min-w-0">
        <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {label}
        </div>
        <div className="break-words text-sm font-medium text-foreground">
          {value}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  eyebrow,
}: {
  project: CertificateProject;
  eyebrow: string;
}) {
  return (
    <Card className="border-border/70 bg-card/80 shadow-lg">
      <CardHeader>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          {eyebrow}
        </span>
        <CardTitle className="mt-1 font-headline text-2xl sm:text-3xl">
          {project.title}
        </CardTitle>
        <div className="mt-2 flex flex-wrap gap-2">
          <Badge variant="secondary">{project.category}</Badge>
          <Badge variant="outline">{project.status}</Badge>
        </div>
        <CardDescription className="mt-4 text-sm leading-7 text-muted-foreground">
          {project.summary}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            What it does
          </h3>
          <ul className="mt-3 space-y-2">
            {project.features.map(feature => (
              <li key={feature} className="flex items-start gap-3 text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span className="text-foreground/90">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <Cpu className="h-3.5 w-3.5" />
            Built with
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tech.map(tool => (
              <Badge key={tool} variant="outline" className="font-normal">
                {tool}
              </Badge>
            ))}
          </div>
        </div>

        {project.liveUrl && (
          <Button asChild variant="outline" className="w-full sm:w-auto">
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              View live project
              <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

export default async function VerifyCertificatePage({ params }: PageProps) {
  const { serial } = await params;
  const cert = getCertificate(serial);

  if (!cert) {
    return (
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-lg rounded-2xl border border-border/70 bg-card/80 p-8 text-center shadow-xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <AlertTriangle className="h-7 w-7" />
            </div>
            <h1 className="mt-5 font-headline text-2xl font-bold">
              Certificate not found
            </h1>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              We couldn&apos;t find a certificate with the serial{' '}
              <span className="font-mono font-semibold text-foreground">
                {serial}
              </span>
              . Please check the serial printed on the certificate and try
              again.
            </p>
            <div className="mt-6">
              <Button asChild>
                <Link href="/verify">Verify another certificate</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const verifyUrl = `${siteConfig.url}/verify/${cert.serial}`;
  const multiple = cert.projects.length > 1;

  return (
    <>
      {/* Verified header */}
      <section className="relative overflow-hidden py-12 sm:py-16 md:py-20">
        <div className="absolute inset-0 z-[-1]">
          <div className="absolute inset-0 bg-background" />
          <div
            className="absolute bottom-0 left-1/2 top-0 w-full max-w-[100vw] -translate-x-1/2 rounded-full"
            style={{
              background:
                'radial-gradient(circle at center, hsl(var(--primary) / 0.10), transparent 45%)',
            }}
          />
        </div>
        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-1.5 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="h-4 w-4" />
              Verified Certificate
            </span>
            <p className="mt-6 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
              This certifies that
            </p>
            <h1 className="mt-2 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              {cert.name}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              completed the{' '}
              <span className="font-semibold text-foreground">
                InventaCore AI Virtual Internship Program
              </span>{' '}
              in{' '}
              <span className="font-semibold text-foreground">
                {cert.certTrack}
              </span>
              , building the {multiple ? 'projects' : 'project'} below.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span className="font-mono">{cert.serial}</span>
              <span aria-hidden className="text-border">
                •
              </span>
              <span>Issued {cert.issued}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="pb-16 md:pb-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-[1fr_300px] lg:items-start">
            {/* Projects */}
            <div className="space-y-6">
              {cert.projects.map((project, i) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  eyebrow={
                    multiple
                      ? `Internship Project ${i + 1} of ${cert.projects.length}`
                      : 'Internship Project'
                  }
                />
              ))}
            </div>

            {/* Verification details + QR */}
            <div className="space-y-6">
              <Card className="border-border/70 bg-card/80 shadow-lg">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <BadgeCheck className="h-5 w-5 text-emerald-500" />
                    Verification details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <MetaItem
                    icon={<Hash className="h-4 w-4" />}
                    label="Serial"
                    value={cert.serial}
                  />
                  <MetaItem
                    icon={<Route className="h-4 w-4" />}
                    label="Track"
                    value={cert.certTrack}
                  />
                  <MetaItem
                    icon={<GraduationCap className="h-4 w-4" />}
                    label="University"
                    value={cert.university}
                  />
                  <MetaItem
                    icon={<CalendarRange className="h-4 w-4" />}
                    label="Duration"
                    value={cert.duration}
                  />
                  <MetaItem
                    icon={<CalendarDays className="h-4 w-4" />}
                    label="Issued"
                    value={cert.issued}
                  />
                </CardContent>
              </Card>

              <Card className="border-border/70 bg-card/80 shadow-lg">
                <CardContent className="flex flex-col items-center gap-4 pt-6 text-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/verify/qr/${cert.serial}.svg`}
                    alt={`QR code linking to ${verifyUrl}`}
                    width={176}
                    height={176}
                    className="h-44 w-44 rounded-lg border border-border bg-white p-2"
                  />
                  <p className="text-xs text-muted-foreground">
                    Scan to open this verification page
                  </p>
                  <Button asChild className="w-full">
                    <a
                      href={`/certificates/${cert.serial}.html`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download certificate
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Authenticity note */}
          <div className="mx-auto mt-10 max-w-4xl rounded-xl border border-border/60 bg-secondary/30 p-5 text-center text-sm text-muted-foreground">
            This record is published by {siteConfig.legalName} at{' '}
            <span className="font-mono">{verifyUrl}</span>. If the details here
            match the certificate you were shown, it is authentic.{' '}
            <Link
              href="/verify"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Verify another
            </Link>
            .
          </div>
        </div>
      </section>
    </>
  );
}
