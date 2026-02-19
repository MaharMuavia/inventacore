'use client';
import {
  BrainCircuit,
  DatabaseZap,
  BotMessageSquare,
  LayoutTemplate,
  Boxes,
} from 'lucide-react';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '../ui/button';

const services = [
  {
    icon: <DatabaseZap className="h-10 w-10 text-primary" />,
    title: 'Data Analysis & EDA',
    description:
      'Unlock insights from your data with cleaning, visualization, and exploratory analysis to create dashboards and reports that tell a story.',
    link: '/services/data-analysis',
  },
  {
    icon: <BrainCircuit className="h-10 w-10 text-primary" />,
    title: 'Machine Learning Models',
    description:
      'Build intelligent systems with custom predictive models, from development and training to deployment and optimization.',
    link: '/services/machine-learning',
  },
  {
    icon: <BotMessageSquare className="h-10 w-10 text-primary" />,
    title: 'AI / LLM-Based Tools',
    description:
      'Leverage the power of Large Language Models to build intelligent chatbots, Auto-EDA tools, and automated agents for your business.',
    link: '/services/ai-llm-tools',
  },
  {
    icon: <LayoutTemplate className="h-10 w-10 text-primary" />,
    title: 'Website Development',
    description:
      'Modern, responsive, and conversion-driven websites that help small businesses establish a strong online presence and grow.',
    link: '/services/website-development',
  },
  {
    icon: <Boxes className="h-10 w-10 text-primary" />,
    title: 'Inventory & Sales Systems',
    description:
      'Customized systems to manage stock, track sales, and optimize operations with real-time data and optional AI-powered insights.',
    link: '/services/inventory-sales-system',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Our Expertise
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We transform your raw data into intelligent, actionable solutions.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map(service => (
            <Card
              key={service.title}
              className="group flex flex-col transform-gpu bg-card/50 transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20"
            >
              <CardHeader className="flex flex-col items-center text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-4 transition-all duration-300 ease-in-out group-hover:scale-110 group-hover:bg-primary/20">
                  {service.icon}
                </div>
                <CardTitle className="font-headline text-xl font-semibold">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow text-center">
                <p className="text-base text-muted-foreground">
                  {service.description}
                </p>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full" variant="outline">
                  <Link href={service.link}>Learn More</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
