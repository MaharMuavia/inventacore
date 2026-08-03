import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Cpu, LineChart, Activity, Check, ShieldCheck, Database, Layers } from 'lucide-react';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';
import Breadcrumb from '@/components/Breadcrumb';
import { LeadForm } from '@/components/shared/lead-form';

export const metadata: Metadata = {
  title: {
    absolute: 'Machine Learning Development Company | Custom Predictive ML | InventaCore AI',
  },
  description:
    'InventaCore AI develops predictive models, forecasting algorithms, classification systems, anomaly detection engines, and recommendation tools for operational deployment.',
  alternates: {
    canonical: `${siteConfig.url}/services/machine-learning-development`,
  },
  openGraph: {
    title: 'Machine Learning Development Company | Custom Predictive ML | InventaCore AI',
    description:
      'InventaCore AI develops predictive models, forecasting algorithms, classification systems, anomaly detection engines, and recommendation tools for operational deployment.',
    url: `${siteConfig.url}/services/machine-learning-development`,
    siteName: siteConfig.name,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Machine Learning Development Company | Custom Predictive ML | InventaCore AI',
    description:
      'InventaCore AI develops predictive models, forecasting algorithms, classification systems, anomaly detection engines, and recommendation tools for operational deployment.',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteConfig.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Machine Learning Development', item: `${siteConfig.url}/services/machine-learning-development` },
  ],
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Machine Learning Development Services',
  provider: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url },
  serviceType: 'Machine Learning Engineering, Predictive Analytics, MLOps',
  url: `${siteConfig.url}/services/machine-learning-development`,
  description: 'Custom ML model development, exploratory data analysis, algorithm training, validation, containerized deployment, and MLOps monitoring.',
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How much data is required to build a custom machine learning model?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Data requirements depend on problem complexity and signal density. For structured tabular classification or regression, thousands of clean historical records may suffice. For complex computer vision or NLP tasks, transfer learning and pre-trained backbones can dramatically lower required dataset size.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do you handle machine learning model drift over time?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We implement automated MLOps monitoring pipelines that continuously track input data drift and accuracy degradation, triggering automated alert thresholds and retraining workflows.',
      },
    },
  ],
};

export default function MachineLearningDevelopmentPage() {
  return (
    <>
      <SchemaMarkup
        schemas={[
          { id: 'breadcrumb-ml', schema: breadcrumbSchema },
          { id: 'service-ml', schema: serviceSchema },
          { id: 'faq-ml', schema: faqSchema },
        ]}
      />

      <section className="w-full py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Services', href: '/services' },
              { label: 'Machine Learning Development' },
            ]}
          />
          <div className="mt-8 max-w-4xl">
            <Badge variant="outline" className="mb-4">
              Predictive Modeling &amp; MLOps Infrastructure
            </Badge>
            <h1 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Machine Learning Development Services
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground md:text-xl">
              Turn complex enterprise datasets into high-accuracy predictive models, forecasting engines, classification systems, and automated decision tools built for real operational environments.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="#consultation">Request Machine Learning Estimate</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/portfolio">Explore ML Projects</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services & Deliverables */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-2xl font-bold text-center sm:text-3xl">
            Custom Machine Learning Capabilities
          </h2>
          <p className="mt-3 text-center text-muted-foreground max-w-2xl mx-auto">
            We deliver complete end-to-end ML lifecycle engineering—from data preprocessing to production API serving.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            <Card>
              <CardHeader>
                <LineChart className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-xl">Predictive Modeling &amp; Forecasting</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                Time-series forecasting, demand estimation, churn prediction, and customer lifetime value (LTV) modeling using classical statistical methods and deep neural nets.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Activity className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-xl">Anomaly Detection &amp; Quality Control</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                Unsupervised anomaly detection engines for sensor streams, financial transaction fraud, system log anomalies, and operational outlier identification.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Cpu className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-xl">Production MLOps Pipelines</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                Automated model training, feature store setup, model registry configuration, containerized serving (Docker/Kubernetes), and real-time performance monitoring.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h2 className="font-headline text-2xl font-bold sm:text-3xl">
              Machine Learning Tech Stack
            </h2>
            <p className="mt-3 text-muted-foreground">
              We leverage production-proven open source tools and specialized cloud AI services.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['Python', 'Scikit-learn', 'XGBoost', 'LightGBM', 'PyTorch', 'TensorFlow', 'Pandas', 'NumPy', 'FastAPI', 'MLflow', 'Docker', 'AWS SageMaker', 'GCP Vertex AI'].map((tech) => (
                <Badge key={tech} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-headline text-2xl font-bold text-center sm:text-3xl mb-8">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>How much data is required to build a custom machine learning model?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                Data requirements depend on problem complexity and signal density. For structured tabular classification or regression, thousands of clean historical records may suffice. For complex computer vision or NLP tasks, transfer learning and pre-trained backbones can dramatically lower required dataset size.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>How do you handle machine learning model drift over time?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                We implement automated MLOps monitoring pipelines that continuously track input data drift and accuracy degradation, triggering automated alert thresholds and retraining workflows.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Lead Form */}
      <section id="consultation" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="font-headline text-2xl font-bold">Request Machine Learning Estimate</CardTitle>
              <p className="text-sm text-muted-foreground mt-2">
                Consult with our ML engineers about your dataset and prediction requirements.
              </p>
            </CardHeader>
            <CardContent>
              <LeadForm
                source="Machine Learning Development Page"
                formFields={['name', 'email', 'company', 'role', 'projectType', 'budget', 'message']}
                buttonText="Submit ML Proposal Request"
                successMessage="Thank you. Our ML lead will get back to you shortly."
              />
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
