import {
  Briefcase,
  Cpu,
  FastForward,
  MessageSquare,
  Scaling,
  Wrench,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/lib/site';

const features = [
  {
    icon: <Briefcase className="h-8 w-8" />,
    title: 'Real-World Experience',
    description:
      'Our team has delivered complex data projects across various industries.',
  },
  {
    icon: <Wrench className="h-8 w-8" />,
    title: 'Industry-Standard Tools',
    description:
      'We use the latest, most effective technologies for robust solutions.',
  },
  {
    icon: <Cpu className="h-8 w-8" />,
    title: 'Custom AI Solutions',
    description:
      'Solutions are tailored to your unique data and business challenges.',
  },
  {
    icon: <FastForward className="h-8 w-8" />,
    title: 'Fast Delivery',
    description:
      'An agile approach ensures rapid development and iterative feedback.',
  },
  {
    icon: <MessageSquare className="h-8 w-8" />,
    title: 'Clear Communication',
    description:
      'We maintain transparent and consistent communication throughout the project.',
  },
  {
    icon: <Scaling className="h-8 w-8" />,
    title: 'Scalable Architecture',
    description:
      'Our solutions are built to grow with your business needs and data volume.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="about" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <Badge variant="secondary">Why {siteConfig.name}?</Badge>
          <h2 className="mt-4 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Your Trusted AI & Data Partner
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We are committed to excellence, innovation, and your success.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(feature => (
            <div
              key={feature.title}
              className="flex items-start space-x-4 rounded-lg p-4 transition-colors hover:bg-secondary/50"
            >
              <div className="mt-1 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                {feature.icon}
              </div>
              <div>
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="mt-1 text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
            <Button asChild>
                <Link href="/about">Learn More About Us</Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
