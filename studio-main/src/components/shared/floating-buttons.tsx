'use client';
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';
import Link from 'next/link';

export default function FloatingButtons() {
  return (
    <>
      {/* Sticky Bottom Bar on Mobile */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-sm p-2 border-t border-border z-40">
        <Button asChild className="w-full" size="lg">
          <Link href="/free-consultation">Get Free Consultation</Link>
        </Button>
      </div>

      {/* Floating WhatsApp Button on Desktop */}
      <div className="hidden sm:block fixed bottom-6 right-6 z-40">
        <Button asChild size="icon" className="rounded-full w-14 h-14 shadow-lg">
          <Link
            href="https://wa.me/923266890766"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
          >
            <MessageCircle className="w-7 h-7" />
          </Link>
        </Button>
      </div>
    </>
  );
}
