import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { ConsultationForm } from '@/components/consultation-form';
import { ConsultationLink } from '@/components/elite-offer';
import { elite } from '@/content/programs';
import { buildWhatsAppUrl } from '@/lib/consultation';
import { academy, createPageMetadata } from '@/lib/site';

export const metadata = createPageMetadata(academy.elitePath, elite.name, 'Explore the InventaCore Elite curriculum, enterprise capstone, and consultation process.');

const questions = [
  { question: 'Who is the program for?', answer: 'Software developers, AI engineers, automation specialists, and technical professionals who want to deliver AI projects in customer environments. The consultation covers your background and any preparation you may need.' },
  { question: 'How are fees determined?', answer: 'Fees depend on the training scope, duration, and mentorship requirements agreed through consultation.' },
  { question: 'How does Elite relate to Academy memberships?', answer: 'Elite has a separate application, training agreement, and enrollment process.' },
] as const;

export default function ForwardDeployedEngineer() {
  const whatsapp = buildWhatsAppUrl(process.env.ACADEMY_WHATSAPP_NUMBER);

  return (
    <>
      <section className="elite-surface elite-hero">
        <div className="shell">
          <p className="eyebrow">InventaCore Elite · {elite.name}</p>
          <h1>{elite.headline}</h1>
          <p className="lede">{elite.tagline}</p>
          <p className="price-request">{elite.pricing}</p>
          <div className="actions">
            <ConsultationLink />
            <Link className="button button-elite-outline" href="#curriculum">Explore the Curriculum</Link>
          </div>
        </div>
      </section>

      <div className="shell">
        <section className="section section-split" aria-labelledby="role-title">
          <h2 id="role-title">What does a Forward Deployed Engineer do?</h2>
          <div className="prose-copy">
            <p>Forward Deployed Engineers work with customers to understand operational problems, design solutions around existing systems, and show how well those solutions work in practice.</p>
            <p>The program combines customer discovery, applied AI, enterprise integrations, security, and production operations. Its capstone includes a technical proposal, deployment, evaluation, and handover.</p>
          </div>
        </section>

        <section className="section divided" id="curriculum" aria-labelledby="curriculum-title">
          <div className="section-heading">
            <h2 id="curriculum-title">The curriculum</h2>
            <p className="lede">The recommended {elite.durationWeeks}-week plan moves from engineering foundations to an enterprise capstone. Each phase has a practical outcome.</p>
          </div>
          <ol className="curriculum">
            {elite.curriculum.map((phase) => (
              <li key={phase.weeks}>
                <details>
                  <summary>
                    <span className="curriculum-weeks">Weeks {phase.weeks}</span>
                    <strong>{phase.title}</strong>
                    <ChevronDown size={19} aria-hidden="true" />
                  </summary>
                  <div className="curriculum-detail">
                    <p>{phase.topics}</p>
                    <p><strong>Project outcome.</strong> {phase.outcome}</p>
                  </div>
                </details>
              </li>
            ))}
          </ol>
          {whatsapp && <div className="actions curriculum-actions"><ConsultationLink /></div>}
        </section>

        <section className="section divided section-split" aria-labelledby="mentorship-title">
          <h2 id="mentorship-title">Mentorship, capstone, and portfolio</h2>
          <div className="prose-copy">
            <p>Use your capstone to demonstrate customer discovery, architecture, safe deployment, and evaluation. The portfolio outcome is a case study that explains the problem, your decisions, and the evidence behind the result.</p>
            <p>Discuss one-to-one technical mentorship, code and architecture reviews, career preparation, and the time commitment during consultation. The training scope and mentorship cadence are agreed individually.</p>
          </div>
        </section>

        <section className="section divided section-split" id="consultation" aria-labelledby="consultation-title">
          <div className="section-heading">
            <h2 id="consultation-title">Admissions &amp; consultation</h2>
            <p className="lede">Start by discussing your experience and goals. Admissions are application-based, with a training scope and quote agreed before enrollment.</p>
            <p className="consultation-price">{elite.pricing}</p>
          </div>
          <div className="surface-card consultation-card">
            {whatsapp ? <ConsultationLink /> : <ConsultationForm />}
          </div>
        </section>

        <section className="section divided section-split" aria-labelledby="questions-title">
          <h2 id="questions-title">Common questions</h2>
          <div className="faq-list">
            {questions.map(({ question, answer }) => (
              <details key={question}>
                <summary><strong>{question}</strong><ChevronDown size={19} aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
