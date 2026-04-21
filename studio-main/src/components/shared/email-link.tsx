import { ReactNode } from 'react';
import { buttonVariants, type ButtonProps } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { buildContactMailtoUrl } from '@/lib/contact-link';

type EmailLinkButtonProps = {
  children: ReactNode;
  className?: string;
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
  icon?: ReactNode;
};

export function EmailLinkButton({
  children,
  className,
  variant = 'outline',
  size = 'default',
  icon,
}: EmailLinkButtonProps) {
  return (
    <a
      href={buildContactMailtoUrl()}
      className={cn(buttonVariants({ variant, size }), className)}
    >
      {icon}
      {children}
    </a>
  );
}
