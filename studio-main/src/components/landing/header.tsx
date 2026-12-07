
'use client';

import { Menu } from 'lucide-react';
import Link from 'next/link';
import * as React from 'react';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { ThemeToggle } from '@/components/theme-toggle';
import { usePathname } from 'next/navigation';
import { LogoIcon } from '../icons/logo-icon';
import { siteConfig } from '@/lib/site';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/process', label: 'Process' },
  { href: '/portfolio', label: 'Case Studies' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Insights' },
  { href: '/team', label: 'Team' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

export default function Header({ academyEnabled }: { academyEnabled: boolean }) {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const [, hash = ''] = href.split('#');
    if (!hash) {
      return;
    }

    if (pathname !== '/') {
      return;
    }

    event.preventDefault();
    if (hash === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', '/#home');
      setOpen(false);
      return;
    }

    const target = document.getElementById(hash);
    if (!target) {
      return;
    }

    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `/#${hash}`);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 hidden xl:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <LogoIcon className="h-6 w-6" />
            <span className="hidden font-bold sm:inline-block">
              {siteConfig.name}
            </span>
          </Link>
          <nav className="site-nav flex items-center gap-5 whitespace-nowrap text-xs">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                onClick={event => handleNavClick(event, link.href)}
                className="transition-colors hover:text-foreground/80 text-foreground/60"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Mobile Menu */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              className="mr-2 px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 xl:hidden"
            >
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="pr-0" aria-describedby={undefined}>
            <SheetTitle className="sr-only">Site navigation</SheetTitle>
            <Link
              href="/"
              className="mb-4 flex items-center"
            >
              <LogoIcon className="mr-2 h-6 w-6" />
              <span className="font-bold">{siteConfig.name}</span>
            </Link>
            <div className="site-nav flex flex-col space-y-3 text-sm">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={event => handleNavClick(event, link.href)}
                  className="transition-colors hover:text-foreground/80 text-foreground/60"
                >
                  {link.label}
                </Link>
              ))}
              {academyEnabled && (
                <a href="/academy" className="text-foreground/60 transition-colors hover:text-foreground/80">
                  Academy
                </a>
              )}
            </div>
          </SheetContent>
        </Sheet>
        <Link href="/" className="flex items-center space-x-2 xl:hidden">
          <LogoIcon className="h-6 w-6" />
          <span className="font-bold">{siteConfig.name}</span>
        </Link>

        <div className="flex flex-1 items-center justify-end space-x-2">
          <ThemeToggle />
          {academyEnabled && (
            <Button asChild variant="outline" size="sm">
              <a href="/academy">Academy</a>
            </Button>
          )}
          <Button asChild className="hidden sm:inline-flex">
            <Link href="/free-consultation">Book an AI Consultation</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
