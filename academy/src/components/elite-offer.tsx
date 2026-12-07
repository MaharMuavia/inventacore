import Link from 'next/link';
import { elite } from '@/content/programs';
import { buildWhatsAppUrl } from '@/lib/consultation';
import { academy } from '@/lib/site';

export function ConsultationLink() {
  const url = buildWhatsAppUrl(process.env.ACADEMY_WHATSAPP_NUMBER);
  return url
    ? <a className="button button-primary" href={url}>Discuss on WhatsApp</a>
    : <Link className="button button-primary" href={`${academy.elitePath}#consultation`}>Request a consultation</Link>;
}

export function EliteOffer() {
  return (
    <section className="elite-surface elite-offer" aria-labelledby="elite-offer-title">
      <div>
        <p className="eyebrow">InventaCore Elite</p>
        <h2 id="elite-offer-title">{elite.name}</h2>
        <p>Follow an enterprise AI project from customer discovery to deployment, evaluation, and handover.</p>
      </div>
      <div className="elite-offer-action">
        <p className="price-request">{elite.pricing}</p>
        <div className="actions">
          <Link className="button button-outline" href={academy.elitePath}>Explore Elite</Link>
          <ConsultationLink />
        </div>
      </div>
    </section>
  );
}
