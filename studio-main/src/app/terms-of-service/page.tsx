import type { Metadata } from 'next';
import { buildContactMailtoUrl } from '@/lib/contact-link';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Terms of Service | InventaCore AI',
  },
  description:
    'Terms of Service for InventaCore AI website usage, project inquiries, and service engagement.',
  alternates: {
    canonical: `${siteConfig.url}/terms-of-service`,
  },
  openGraph: {
    title: 'Terms of Service | InventaCore AI',
    description:
      'Terms of Service for InventaCore AI website usage, project inquiries, and service engagement.',
    url: `${siteConfig.url}/terms-of-service`,
    siteName: siteConfig.name,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Terms of Service | InventaCore AI',
    description:
      'Terms of Service for InventaCore AI website usage, project inquiries, and service engagement.',
  },
};

export default function TermsOfServicePage() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto max-w-4xl px-4">
        <h1 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Effective date: March 6, 2026
        </p>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            These Terms of Service govern your use of InventaCore AI&apos;s website
            and inquiry forms. By using this site, you agree to these terms.
          </p>

          <h2>1. Services</h2>
          <p>
            InventaCore AI provides AI, machine learning, data analysis, and web
            development services. Final project scope, pricing, and delivery
            are defined in separate written agreements.
          </p>

          <h2>2. Acceptable Use</h2>
          <p>You agree not to:</p>
          <ul>
            <li>Submit unlawful, harmful, or misleading content.</li>
            <li>Upload data you do not have rights to share.</li>
            <li>Attempt to disrupt, probe, or misuse website systems.</li>
          </ul>

          <h2>3. User Content and Data</h2>
          <p>
            You retain ownership of your submitted materials. You grant
            InventaCore AI permission to process shared data solely to evaluate or
            deliver requested services.
          </p>

          <h2>4. Intellectual Property &amp; Deliverables</h2>
          <p>
            Ownership of custom project deliverables is defined in individual signed agreements. Third-party libraries, foundation models, external APIs, open-source packages, cloud services, and pre-existing company components remain subject to their respective licenses and terms.
          </p>

          <h2>5. No Warranty</h2>
          <p>
            The website is provided on an &quot;as is&quot; and &quot;as available&quot;
            basis without warranties of any kind, to the extent permitted by
            law.
          </p>

          <h2>6. Limitation of Liability</h2>
          <p>
            InventaCore is not liable for indirect or consequential damages
            arising from website use. Project-specific liability terms are
            governed by signed contracts.
          </p>

          <h2>7. Changes to Terms</h2>
          <p>
            We may update these terms from time to time. Continued use after
            updates indicates acceptance of the revised terms.
          </p>

          <h2>8. Contact</h2>
          <p>
            Questions about these terms can be sent to
            {' '}
            <a
              href={buildContactMailtoUrl()}
            >
              contact@inventacore.org
            </a>.
          </p>

          <p className="rounded-md border border-border bg-secondary/40 p-3 text-sm">
            Disclaimer: This content is a general template for operational use
            and is not legal advice.
          </p>
        </div>
      </div>
    </section>
  );
}
