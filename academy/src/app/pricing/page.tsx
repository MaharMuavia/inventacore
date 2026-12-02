import { EliteOffer } from '@/components/elite-offer';
import { MembershipGrid } from '@/components/membership-grid';
import { createPageMetadata } from '@/lib/site';

export const metadata = createPageMetadata('/pricing', 'Membership Pricing', 'Compare the planned Free, Plus, and Pro memberships and explore the standalone Elite program.');

export default function Pricing() {
  return (
    <div className="shell section pricing-page">
      <div className="section-heading">
        <h1>Academy memberships</h1>
        <p className="lede">Compare the planned monthly memberships. Enrollment and checkout will open in a later release.</p>
      </div>
      <MembershipGrid heading="h2" />
      <div className="pricing-elite">
        <EliteOffer />
      </div>
    </div>
  );
}
