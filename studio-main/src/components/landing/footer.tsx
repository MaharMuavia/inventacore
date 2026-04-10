import Link from 'next/link';
import { Github, Linkedin, Mail } from 'lucide-react';
import { LogoIcon } from '../icons/logo-icon';
import { Button } from '@/components/ui/button';
import { EmailLinkButton } from '../shared/email-link';
import { siteConfig } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="bg-secondary/50 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <a href="/" className="flex items-center space-x-2">
              <LogoIcon className="h-8 w-8" />
              <span className="text-xl font-bold">{siteConfig.name}</span>
            </a>
            <p className="mt-4 text-sm text-muted-foreground">
              Turning raw data into intelligent, AI-driven solutions.
            </p>
            <div className="mt-6 flex space-x-4">
              <a
                href="https://github.com/MaharMuavia"
                target='_blank'
                aria-label={`${siteConfig.name} on GitHub`}
                className="text-muted-foreground hover:text-foreground"
              >
                <Github className="h-6 w-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/maharmuavia"
                target='_blank'
                aria-label={`${siteConfig.name} on LinkedIn`}
                className="text-muted-foreground hover:text-foreground"
              >
                <Linkedin className="h-6 w-6" />
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 md:col-span-3 md:grid-cols-4">
            <div>
              <h3 className="font-semibold text-foreground">Services</h3>
              <ul className="mt-4 space-y-2">
                <li>
                  <a href="/services/data-analysis" className="text-sm text-muted-foreground hover:text-foreground">
                    Data Analysis
                  </a>
                </li>
                <li>
                  <a href="/services/machine-learning" className="text-sm text-muted-foreground hover:text-foreground">
                    ML Models
                  </a>
                </li>
                <li>
                  <a href="/services/ai-llm-tools" className="text-sm text-muted-foreground hover:text-foreground">
                    AI Tools
                  </a>
                </li>
                <li>
                  <a href="/services/website-development" className="text-sm text-muted-foreground hover:text-foreground">
                    Website Dev
                  </a>
                </li>
                <li>
                  <a href="/services/inventory-sales-system" className="text-sm text-muted-foreground hover:text-foreground">
                    Inventory Systems
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Company</h3>
              <ul className="mt-4 space-y-2">
                <li>
                  <a href="/about" className="text-sm text-muted-foreground hover:text-foreground">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="/blog" className="text-sm text-muted-foreground hover:text-foreground">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="/portfolio" className="text-sm text-muted-foreground hover:text-foreground">
                    Portfolio
                  </a>
                </li>
                <li>
                  <a href="/faq" className="text-sm text-muted-foreground hover:text-foreground">
                    FAQ
                  </a>
                </li>
                 <li>
                  <a href="/pricing" className="text-sm text-muted-foreground hover:text-foreground">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="/privacy-policy" className="text-sm text-muted-foreground hover:text-foreground">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="/terms-of-service" className="text-sm text-muted-foreground hover:text-foreground">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Students</h3>
              <div className="mt-4 space-y-3">
                <Button asChild size="sm" variant="secondary" className="w-full justify-start">
                  <Link href="/students">Student Support</Link>
                </Button>
                <Link
                  href="/european-scholarships"
                  className="block text-sm text-muted-foreground hover:text-foreground"
                >
                  European Scholarships Tracker
                </Link>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Contact</h3>
              <ul className="mt-4 space-y-2">
                <li>
                  <EmailLinkButton
                    variant="link"
                    size="sm"
                    className="text-muted-foreground hover:text-foreground p-0"
                    icon={<Mail className="h-4 w-4" />}
                  >
                    Email Us
                  </EmailLinkButton>
                </li>
                <li>
                  <a
                    href="https://wa.me/923266890766"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
