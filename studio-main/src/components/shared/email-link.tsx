import { ReactNode } from 'react';
import { buttonVariants, type ButtonProps } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type EmailLinkButtonProps = {
  children: ReactNode;
  className?: string;
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
  icon?: ReactNode;
};

const EMAIL = 'contact@inventacore.org';
const SUBJECT = 'Project Inquiry - InventaCore';
const BODY = `Hi InventaCore Team,

I am interested in your services.

Project details:
Name:
Company:
Service Needed:
Budget:

Looking forward to hearing from you.`;

const MAILTO_LINK = `mailto:${EMAIL}?subject=${encodeURIComponent(
  SUBJECT,
)}&body=${encodeURIComponent(BODY)}`;

export function EmailLinkButton({
  children,
  className,
  variant = 'outline',
  size = 'default',
  icon,
}: EmailLinkButtonProps) {
  return (
    <a
      href={MAILTO_LINK}
      className={cn(buttonVariants({ variant, size }), className)}
    >
      {icon}
      {children}
    </a>
  );
}
