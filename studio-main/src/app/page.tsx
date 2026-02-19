import AiAnalystDemo from '@/components/landing/ai-analyst-demo';
import Cta from '@/components/landing/cta';
import Hero from '@/components/landing/hero';
import HowItWorks from '@/components/landing/how-it-works';
import Portfolio from '@/components/landing/portfolio';
import PricingTeaser from '@/components/landing/pricing-teaser';
import Services from '@/components/landing/services';
import Testimonials from '@/components/landing/testimonials';
import WhyChooseUs from '@/components/landing/why-choose-us';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <HowItWorks />
      <Portfolio />
      <AiAnalystDemo />
      <WhyChooseUs />
      <Testimonials />
      <PricingTeaser />
      <Cta />
    </>
  );
}
