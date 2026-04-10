import type { Metadata } from 'next';
import { Space_Grotesk } from 'next/font/google';
import './globals.css';
import Script from 'next/script';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import DeferredClientWidgets from '@/components/shared/deferred-client-widgets';
import { SchemaMarkup } from '@/components/SchemaMarkup';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://inventacore.org'),
  alternates: {
    canonical: 'https://inventacore.org',
  },
  robots: {
    index: true,
    follow: true,
  },
  title: {
    template: '%s | InventaCore',
    default:
      'InventaCore | Custom AI Development & Data Science Solutions',
  },
  description:
    'InventaCore offers expert AI and data science services. We build custom machine learning models, AI-powered tools, and provide in-depth data analysis for startups, students, and businesses.',
  keywords: [
    'AI development',
    'Data Science',
    'Machine Learning',
    'Custom AI solutions',
    'Data Analysis',
    'Predictive Modeling',
    'LLM Tools',
    'AI Company',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://inventacore.org',
    siteName: 'InventaCore',
    title: 'InventaCore | Custom AI Development & Data Science Solutions',
    description:
      'Custom AI development, data science, and machine learning solutions built for production.',
    images: [
      {
        url: 'https://inventacore.org/og-image.png',
        width: 1200,
        height: 630,
        alt: 'InventaCore - Custom AI Development & Data Science Solutions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'InventaCore | Custom AI Development & Data Science Solutions',
    description:
      'Custom AI development, data science, and machine learning solutions built for production.',
    images: ['https://inventacore.org/og-image.png'],
  },
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/apple-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable}`}
      style={{ scrollBehavior: 'smooth' }}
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
          schemas={[
            {
              id: 'organization-schema',
              schema: {
                '@context': 'https://schema.org',
                '@type': 'Organization',
                name: 'InventaCore',
                url: 'https://inventacore.org',
                logo: 'https://inventacore.org/logo.png',
                description:
                  'Custom AI development, machine learning models, and data science solutions for startups and businesses.',
                contactPoint: {
                  '@type': 'ContactPoint',
                  contactType: 'customer service',
                  availableLanguage: 'English',
                },
                sameAs: [],
              },
            },
          ]}
        />
      </head>
      <body className="font-body antialiased flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster />
        <DeferredClientWidgets />
      </body>
    </html>
  );
}
