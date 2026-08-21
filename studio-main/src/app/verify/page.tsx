import type { Metadata } from 'next';
import { ShieldCheck, QrCode, FileCheck2 } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { siteConfig } from '@/lib/site';
import { VerifyLookupForm } from './verify-lookup-form';

export const metadata: Metadata = {
  title: {
    absolute: 'Verify a Certificate | InventaCore AI',
  },
  description:
    'Confirm the authenticity of an InventaCore AI Virtual Internship certificate. Enter the certificate serial number or scan the QR code on the certificate.',
  alternates: {
    canonical: `${siteConfig.url}/verify`,
  },
  // Verification pages are unlisted — reachable by link/QR, not indexed.
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

const steps = [
  {
    icon: <QrCode className="h-6 w-6" />,
    title: 'Scan or enter the serial',
    description:
      'Scan the QR code on the certificate, or type the serial number printed on it (for example INV-INT-2026-0101).',
  },
  {
    icon: <FileCheck2 className="h-6 w-6" />,
    title: 'View the record',
    description:
      'Each serial opens the official record: the recipient, the program, the project they built, and the dates.',
  },
  {
    icon: <ShieldCheck className="h-6 w-6" />,
    title: 'Confirm authenticity',
    description:
      'If the details match the certificate, it is genuine and was issued by InventaCore AI.',
  },
];

export default function VerifyLandingPage() {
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
          <div className="mx-auto max-w-2xl text-center">
            <Badge
              variant="secondary"
              className="px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em]"
            >
              Certificate Verification
            </Badge>
            <h1 className="mt-4 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Verify an InventaCore Certificate
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
              Enter the serial number printed on the certificate to confirm it
              is authentic and see the internship project it was awarded for.
            </p>
            <div className="mt-8">
              <VerifyLookupForm />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-4 sm:grid-cols-3">
            {steps.map(step => (
              <div
                key={step.title}
                className="h-full rounded-2xl border border-border/70 bg-card/80 p-6 shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  {step.icon}
                </div>
                <h2 className="mt-4 text-lg font-bold">{step.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
