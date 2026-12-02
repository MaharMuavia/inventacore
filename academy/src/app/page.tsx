import Link from 'next/link';
import { Blocks, CodeXml, MessageCircle, Workflow } from 'lucide-react';
import { EliteOffer } from '@/components/elite-offer';
import { MembershipGrid } from '@/components/membership-grid';
import { learningMethod, learningPaths } from '@/content/programs';
import { buildWhatsAppUrl, courseInquiryMessage } from '@/lib/consultation';
import { academy, createPageMetadata } from '@/lib/site';

export const metadata = createPageMetadata('/', 'Practical AI Engineering', academy.description);

const pathIcons = [CodeXml, Workflow, Blocks] as const;

export default function Home() {
  const courseInquiryHref = buildWhatsAppUrl(process.env.ACADEMY_WHATSAPP_NUMBER, courseInquiryMessage)
    ?? buildWhatsAppUrl(academy.courseInquiryWhatsApp, courseInquiryMessage);

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: academy.name,
    url: academy.url,
    description: academy.description,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website).replace(/</g, '\\u003c') }} />
      <section className="hero">
        <div className="shell hero-layout">
          <div className="hero-copy">
            <p className="eyebrow">{academy.tagline}</p>
            <h1>The Future Belongs to Those Who <em>Build With AI.</em></h1>
            <p className="lede">Master emerging AI technologies, build real-world products, develop professional engineering skills and accelerate your career through continuous practical learning.</p>
            <div className="actions">
              <Link className="button button-primary" href="#learning-paths">Explore Learning Paths</Link>
              <Link className="button button-outline" href="/pricing">View Memberships</Link>
            </div>
          </div>
          <figure className="method-panel">
            <figcaption>From concept to deployment</figcaption>
            <ol>
              {learningMethod.map((step) => (
                <li key={step.title}>
                  <strong>{step.title}</strong>
                  <span>{step.description}</span>
                </li>
              ))}
            </ol>
          </figure>
        </div>
      </section>
      <section className="shell section" id="learning-paths" aria-labelledby="paths-title">
        <div className="paths-heading">
          <div className="section-heading">
            <h2 id="paths-title">Learning paths</h2>
            <p className="lede">Explore the first three planned tracks and what you’ll build in each.</p>
          </div>
          {courseInquiryHref && (
            <a className="button button-primary course-inquiry-button" href={courseInquiryHref}>
              <MessageCircle size={18} aria-hidden="true" />
              Course inquiries on WhatsApp
            </a>
          )}
        </div>
        <div className="content-grid">
          {learningPaths.map((path, index) => {
            const Icon = pathIcons[index];
            return (
              <article className="surface-card path-card" key={path.title}>
                <div className="path-icon"><Icon size={22} aria-hidden="true" /></div>
                <h3>{path.title}</h3>
                <p className="muted">{path.description}</p>
                <p className="path-outcome"><strong>Capstone</strong>{path.outcome}</p>
              </article>
            );
          })}
        </div>
      </section>
      <section className="shell section divided" aria-labelledby="memberships-title">
        <div className="section-heading">
          <h2 id="memberships-title">Academy memberships</h2>
          <p className="lede">Preview the planned monthly membership options.</p>
        </div>
        <MembershipGrid heading="h3" />
        <div className="pricing-elite"><EliteOffer /></div>
      </section>
    </>
  );
}
