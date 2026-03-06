import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import ChatWidget from '@/components/shared/chat-widget';
import FloatingButtons from '@/components/shared/floating-buttons';
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';

export const metadata: Metadata = {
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ scrollBehavior: 'smooth' }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster />
        <ChatWidget />
        <FloatingButtons />
      </body>
    </html>
  );
}
