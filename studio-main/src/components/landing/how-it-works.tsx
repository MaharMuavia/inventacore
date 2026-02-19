import {
  ArrowRight,
  Sigma,
  UploadCloud,
  Zap,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { LogoIcon } from '../icons/logo-icon';

const steps = [
  {
    icon: <UploadCloud className="h-8 w-8" />,
    name: 'Upload Data',
    description: 'Securely provide your raw data source.',
  },
  {
    icon: <LogoIcon className="h-8 w-8" />,
    name: 'Analyze',
    description: 'We clean, explore, and visualize your data.',
  },
  {
    icon: <Sigma className="h-8 w-8" />,
    name: 'Predict',
    description: 'Build and train custom machine learning models.',
  },
  {
    icon: <Zap className="h-8 w-8" />,
    name: 'Automate with AI',
    description: 'Deploy intelligent tools and agents.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-32 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <Badge variant="outline">Our Process</Badge>
          <h2 className="mt-4 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            A Simple Path to Intelligence
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We follow a proven, streamlined process to deliver results fast.
          </p>
        </div>

        <div className="relative mt-16">
          <div
            className="absolute left-1/2 top-1/2 hidden h-1 w-full -translate-x-1/2 -translate-y-1/2 lg:block"
            aria-hidden="true"
          >
            <div className="h-full w-full bg-border" />
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div
                key={step.name}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-primary bg-background shadow-lg">
                  <span className="text-primary">{step.icon}</span>
                  <div className="absolute -top-3 flex h-8 w-8 items-center justify-center rounded-full border-2 border-border bg-secondary text-lg font-bold text-primary">
                    {index + 1}
                  </div>
                </div>
                <h3 className="mt-6 text-lg font-semibold text-foreground">
                  {step.name}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
