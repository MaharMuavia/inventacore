import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import localFont from 'next/font/local';
import './globals.css';
import { ThemeToggle } from '@/components/theme-toggle';
import { academy, isIndexingEnabled } from '@/lib/site';
import brandIcon from './icon.png';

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
  metadataBase: new URL(academy.url),
  applicationName: academy.name,
  title: academy.name,
  description: academy.description,
  robots: isIndexingEnabled() ? { index: true, follow: true } : { index: false, follow: false },
};

const restoreTheme = "try { if (localStorage.getItem('academy-theme') === 'dark') document.documentElement.dataset.theme = 'dark'; } catch {}";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${monaSans.variable} ${monaMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <header className="site-header">
          <div className="shell header-inner">
            <Link className="brand" href="/">
              <Image className="brand-mark" src={brandIcon} alt="" width={34} height={34} />
              InventaCore <span>Academy</span>
            </Link>
            <nav aria-label="Main navigation" className="main-nav">
              <Link href="/#learning-paths">Learning Paths</Link>
              <Link href="/pricing">Pricing</Link>
              <Link href={academy.elitePath}>Elite Program</Link>
            </nav>
            <ThemeToggle />
          </div>
        </header>
        <main id="main" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="shell footer-inner">
            <div>
              <p className="footer-brand">{academy.name}</p>
              <p className="muted">{academy.tagline}</p>
            </div>
            <div className="footer-links">
              <a className="button button-outline" href={`mailto:${academy.email}`}>Email</a>
              <a href={academy.parentUrl}>InventaCore AI (Private) Limited</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
