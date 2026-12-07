import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import Script from 'next/script';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import DeferredClientWidgets from '@/components/shared/deferred-client-widgets';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';

const monaSans = localFont({
  src: './fonts/mona-sans.woff2',
  weight: '200 900',
  variable: '--font-mona-sans',
  display: 'swap',
});

const monaMono = localFont({
  src: './fonts/mona-sans-mono.woff2',
  weight: '200 900',
  variable: '--font-mona-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  verification: {
    google: 'google-site-verification-placeholder',
  },
  alternates: {
    canonical: siteConfig.url,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  title: {
    template: `%s | ${siteConfig.name}`,
    default: `Custom AI Development Company | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    'AI development',
    'Data Science',
    'Machine Learning',
    'Custom AI solutions',
    'Data Analysis',
    'Predictive Modeling',
    'LLM Tools',
    'AI Company',
    'AI chatbot development',
    'custom machine learning models',
    'data analytics services',
    'AI consulting',
    'InventaCore',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Custom AI Development & Data Science Solutions`,
    description:
      'Custom AI development, data science, and machine learning solutions built for production.',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - Custom AI Development & Data Science Solutions`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | Custom AI Development & Data Science Solutions`,
    description:
      'Custom AI development, data science, and machine learning solutions built for production.',
    images: [siteConfig.ogImage],
  },
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/apple-icon.png',
  },
  other: {
    'msapplication-TileColor': '#1a1a2e',
    'theme-color': '#1a1a2e',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    alternateName: siteConfig.alternateName,
    url: siteConfig.url,
    logo: siteConfig.logo,
    description: siteConfig.description,
    foundingDate: '2024',
    founder: {
      '@type': 'Person',
      name: siteConfig.founder.name,
      url: siteConfig.founder.url,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: siteConfig.location.city,
      addressCountry: siteConfig.location.country,
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: siteConfig.contact.phone,
        contactType: 'customer service',
        email: siteConfig.contact.email,
        areaServed: ['PK', 'International'],
        availableLanguage: ['English', 'Urdu'],
      },
    ],
    sameAs: [
      siteConfig.social.linkedin,
      siteConfig.social.github,
    ],
    knowsAbout: [
      'Artificial Intelligence',
      'Machine Learning',
      'Data Science',
      'Data Analysis',
      'LLM Development',
      'AI Chatbots',
      'Predictive Modeling',
      'Web Development',
    ],
  };

  return (
    <html
      lang="en"
      className={`dark ${monaSans.variable} ${monaMono.variable}`}
    >
      <head>
        <meta
          name="p:domain_verify"
          content="e1593088355d0a7a36cf14d60e4bae9f"
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-5MK2HTLCYB"
          strategy="afterInteractive"
        />
        <Script id="google-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-5MK2HTLCYB');
          `}
        </Script>
        <SchemaMarkup
          schemas={[{ id: 'organization-schema', schema: organizationSchema }]}
        />
      </head>
      <body className="font-body antialiased flex flex-col min-h-screen">
        <Header academyEnabled={Boolean(process.env.ACADEMY_ORIGIN?.trim())} />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster />
        <DeferredClientWidgets />
      </body>
    </html>
  );
}
