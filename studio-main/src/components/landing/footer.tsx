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
            <Link href="/" className="flex items-center space-x-2">
              <LogoIcon className="h-8 w-8" />
              <span className="text-xl font-bold">{siteConfig.name}</span>
            </Link>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {siteConfig.legalName}
            </p>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Designing and building custom AI agents, LLM applications, machine learning systems, data platforms, and intelligent automation.
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Based in {siteConfig.location.city}, {siteConfig.location.region}
            </p>
            <div className="mt-6 flex space-x-4">
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteConfig.name} on GitHub`}
                className="text-muted-foreground hover:text-foreground"
              >
                <Github className="h-6 w-6" />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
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
                  <Link href="/services/ai-agent-development" className="text-sm text-muted-foreground hover:text-foreground">
                    AI Agent Development
                  </Link>
                </li>
                <li>
                  <Link href="/services/generative-ai-development" className="text-sm text-muted-foreground hover:text-foreground">
                    Generative AI & LLMs
                  </Link>
                </li>
                <li>
                  <Link href="/services/machine-learning-development" className="text-sm text-muted-foreground hover:text-foreground">
                    Machine Learning
                  </Link>
                </li>
                <li>
                  <Link href="/services/data-engineering" className="text-sm text-muted-foreground hover:text-foreground">
                    Data Engineering
                  </Link>
                </li>
                <li>
                  <Link href="/services/data-analytics" className="text-sm text-muted-foreground hover:text-foreground">
                    Data Analytics
                  </Link>
                </li>
                <li>
                  <Link href="/services/ai-automation" className="text-sm text-muted-foreground hover:text-foreground">
                    AI Automation
                  </Link>
                </li>
                <li>
                  <Link href="/services/custom-software-development" className="text-sm text-muted-foreground hover:text-foreground">
                    Custom Software
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Company</h3>
              <ul className="mt-4 space-y-2">
                <li>
                  <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/team" className="text-sm text-muted-foreground hover:text-foreground">
                    Our Team
                  </Link>
                </li>
                <li>
                  <Link href="/portfolio" className="text-sm text-muted-foreground hover:text-foreground">
                    Case Studies
                  </Link>
                </li>
                <li>
                  <Link href="/process" className="text-sm text-muted-foreground hover:text-foreground">
                    Our Process
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground">
                    Insights & Blog
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="text-sm text-muted-foreground hover:text-foreground">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Legal & Talent</h3>
              <ul className="mt-4 space-y-2">
                <li>
                  <Link href="/privacy-policy" className="text-sm text-muted-foreground hover:text-foreground">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms-of-service" className="text-sm text-muted-foreground hover:text-foreground">
                    Terms of Service
                  </Link>
                </li>
                <li className="pt-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-1">Workforce & Learning</span>
                  <Link href="/students" className="text-sm text-muted-foreground hover:text-foreground block">
                    Student & Intern Support
                  </Link>
                  <Link href="/european-scholarships" className="text-sm text-muted-foreground hover:text-foreground block mt-1">
                    Scholarships Tracker
                  </Link>
                </li>
              </ul>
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
                    contact@inventacore.org
                  </EmailLinkButton>
                </li>
                <li>
                  <a
                    href={siteConfig.contact.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    WhatsApp Support
                  </a>
                </li>
                <li className="pt-2 text-xs text-muted-foreground">
                  Islamabad, Pakistan
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} {siteConfig.legalName} ({siteConfig.name}). All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
