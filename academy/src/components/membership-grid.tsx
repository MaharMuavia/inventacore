import { Check } from 'lucide-react';
import { memberships } from '@/content/programs';

const numberFormat = new Intl.NumberFormat('en-PK');

export function MembershipGrid({ heading: Heading }: { heading: 'h2' | 'h3' }) {
  return (
    <div className="content-grid">
      {memberships.map((plan) => (
        <article className="surface-card plan-card" key={plan.name} aria-labelledby={`${plan.name}-title`}>
          <Heading className="plan-title" id={`${plan.name}-title`}>{plan.name}</Heading>
          <p className="muted">{plan.purpose}</p>
          <p className="plan-price"><strong>{`PKR ${numberFormat.format(plan.monthlyPkr)}`}</strong> <span>/ month</span></p>
          <ul className="feature-list">
            {plan.features.map((feature) => (
              <li key={feature}><Check size={17} aria-hidden="true" />{feature}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
