'use client';

import { ReactNode } from 'react';
import { buttonVariants, type ButtonProps } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type EmailLinkButtonProps = {
  children: ReactNode;
  subject?: string;
  className?: string;
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
  icon?: ReactNode;
};

const CONTACT_EMAIL = 'contact@inventacore.org';

export function EmailLinkButton({
  children,
  subject = 'Inquiry - InventaCore',
  className,
  variant = 'outline',
  size = 'default',
  icon,
}: EmailLinkButtonProps) {
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.location.href = mailto;
  };

  return (
    <a
      href={mailto}
      onClick={handleClick}
      target="_self"
      rel="noopener"
      className={cn(buttonVariants({ variant, size }), className)}
    >
      {icon}
      {children}
    </a>
  );
}
