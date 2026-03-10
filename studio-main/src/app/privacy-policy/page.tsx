import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy Policy for InventaCore covering data collection, processing, storage, and user rights.',
};

export default function PrivacyPolicyPage() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto max-w-4xl px-4">
        <h1 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Last updated: March 6, 2026
        </p>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            This Privacy Policy explains how InventaCore collects, uses, and
            protects personal information when you use our website and submit
            project inquiries.
          </p>

          <h2>1. Information We Collect</h2>
          <p>We may collect:</p>
          <ul>
            <li>
              Contact details you provide (name, email, phone, company).
            </li>
            <li>Project details and messages submitted through forms.</li>
            <li>
              Files or datasets you share for consultation or project scoping.
            </li>
            <li>Basic technical and analytics data from website usage.</li>
          </ul>

          <h2>2. How We Use Information</h2>
          <p>We use submitted data to:</p>
          <ul>
            <li>Respond to inquiries and provide project estimates.</li>
            <li>Deliver requested services and support communication.</li>
            <li>Improve service quality, reliability, and security.</li>
            <li>Meet legal and compliance obligations where required.</li>
          </ul>

          <h2>3. Data Uploads</h2>
          <p>
            If you upload data, files, or business documents, we use those
            materials only for requested analysis, development, and support. Do
            not upload data you are not authorized to share.
          </p>

          <h2>4. Data Sharing</h2>
          <p>
            We do not sell personal data. We may share limited information with
            trusted infrastructure providers (for hosting, storage, and form
            processing) only as needed to operate our services.
          </p>

          <h2>5. Data Retention</h2>
          <p>
            We retain information only as long as needed for communication,
            project delivery, and legal or operational requirements.
          </p>

          <h2>6. Security</h2>
          <p>
            We use reasonable technical and organizational measures to protect
            submitted information, but no online method is completely secure.
          </p>

          <h2>7. Your Rights</h2>
          <p>
            You may request access, correction, or deletion of your personal
            information by contacting us at{' '}
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=contact@inventacore.org&su=Project%20Inquiry%20-%20InventaCore&body=Hi%20InventaCore%20Team%2C%0A%0AI%20am%20interested%20in%20your%20services.%0A%0AProject%20details%3A%0A%0AName%3A%20%0ACompany%3A%20%0AService%20Needed%3A%20%0ABudget%3A%20%0A%0ALooking%20forward%20to%20hearing%20from%20you."
              target="_blank"
              rel="noopener noreferrer"
            >
              contact@inventacore.org
            </a>.
          </p>

          <h2>8. Contact</h2>
          <p>
            For privacy questions, contact us at
            {' '}
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=contact@inventacore.org&su=Project%20Inquiry%20-%20InventaCore&body=Hi%20InventaCore%20Team%2C%0A%0AI%20am%20interested%20in%20your%20services.%0A%0AProject%20details%3A%0A%0AName%3A%20%0ACompany%3A%20%0AService%20Needed%3A%20%0ABudget%3A%20%0A%0ALooking%20forward%20to%20hearing%20from%20you."
              target="_blank"
              rel="noopener noreferrer"
            >
              contact@inventacore.org
            </a>.
          </p>

          <p className="rounded-md border border-border bg-secondary/40 p-3 text-sm">
            Disclaimer: This policy template is provided for transparency and
            operational clarity and does not constitute legal advice.
          </p>
        </div>
      </div>
    </section>
  );
}
