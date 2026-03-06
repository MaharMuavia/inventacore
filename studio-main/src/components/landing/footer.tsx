import { Github, Linkedin } from 'lucide-react';
import Link from 'next/link';
import { LogoIcon } from '../icons/logo-icon';

export default function Footer() {
  return (
    <footer className="bg-secondary/50 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center space-x-2">
              <LogoIcon className="h-8 w-8" />
              <span className="text-xl font-bold">InventaCore</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Turning raw data into intelligent, AI-driven solutions.
            </p>
            <div className="mt-6 flex space-x-4">
              <Link
                href="https://github.com/MaharMuavia"
                target='_blank'
                aria-label="InventaCore on GitHub"
                className="text-muted-foreground hover:text-foreground"
              >
                <Github className="h-6 w-6" />
              </Link>
              <Link
                href="https://www.linkedin.com/in/maharmuavia"
                target='_blank'
                aria-label="InventaCore on LinkedIn"
                className="text-muted-foreground hover:text-foreground"
              >
                <Linkedin className="h-6 w-6" />
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 md:col-span-3 md:grid-cols-3">
            <div>
              <h3 className="font-semibold text-foreground">Services</h3>
              <ul className="mt-4 space-y-2">
                <li>
                  <Link
                    href="/#services"
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    Data Analysis
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#services"
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    ML Models
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#services"
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    AI Tools
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Company</h3>
              <ul className="mt-4 space-y-2">
                <li>
                  <Link
                    href="/about"
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    About Us
                  </Link>
                </li>
                 <li>
                  <Link
                    href="/team"
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    Team
                  </Link>
                </li>
                <li>
                  <Link
                    href="/portfolio"
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    Portfolio
                  </Link>
                </li>
                 <li>
                  <Link
                    href="/pricing"
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms-of-service"
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Contact</h3>
              <ul className="mt-4 space-y-2">
                <li>
                  <Link
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=inventacoreai@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    Email Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://wa.me/923266890766"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    WhatsApp
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} InventaCore. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
