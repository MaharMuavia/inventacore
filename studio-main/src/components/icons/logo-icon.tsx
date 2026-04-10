import { cn } from '@/lib/utils';
import * as React from 'react';
import { siteConfig } from '@/lib/site';

export const LogoIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cn('h-6 w-6', className)}
  >
    <title>{`${siteConfig.name} Logo`}</title>
    <path
      d="M19.14 19.14A9 9 0 1 1 4.86 4.86"
      stroke="hsl(var(--primary))"
    />
    <path d="M12 5v14" stroke="hsl(var(--primary))" />
    <circle
      cx="12"
      cy="12"
      r="2.5"
      fill="hsl(var(--accent))"
      stroke="hsl(var(--accent))"
    />
  </svg>
);
