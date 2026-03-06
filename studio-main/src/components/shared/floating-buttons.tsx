'use client';
import { Button } from '@/components/ui/button';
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
    </>
  );
}
