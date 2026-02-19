import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Check, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const tiers = [
  {
    name: 'Starter',
    description: 'For students and individuals starting with data.',
    features: [
      'Basic Data Analysis',
      'Report Generation',
      'Email Support',
    ],
  },
  {
    name: 'Professional',
    description: 'For startups and researchers needing advanced models.',
    features: [
      'Everything in Starter',
      'ML Model Development',
      'Dashboard Creation',
      'Priority Support',
    ],
  },
  {
    name: 'Enterprise',
    description: 'For businesses requiring scalable AI solutions.',
    features: [
      'Everything in Professional',
      'Custom AI/LLM Tools',
      'API Integration',
      'Dedicated Support',
    ],
  },
];

export default function PricingTeaser() {
  return (
    <section id="pricing" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Flexible Plans for Every Need
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Choose the perfect plan to kickstart your data intelligence
            journey.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {tiers.map(tier => (
            <Card
              key={tier.name}
              className={`flex flex-col ${
                tier.name === 'Professional'
                  ? 'border-primary shadow-2xl shadow-primary/10'
                  : ''
              }`}
            >
              <CardHeader className="flex-grow">
                <CardTitle className="font-headline">{tier.name}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  {tier.features.map(feature => (
                    <li key={feature} className="flex items-center">
                      <Check className="mr-2 h-4 w-4 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  asChild
                  className="w-full"
                  variant={
                    tier.name === 'Professional' ? 'default' : 'outline'
                  }
                >
                  <Link href="/custom-quote">Request a Custom Quote</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
         <div className="mt-12 text-center">
          <Button asChild variant="ghost">
            <Link href="/pricing">View Pricing Details <ChevronRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
