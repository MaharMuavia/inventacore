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

const GMAIL_COMPOSE_URL =
  'https://mail.google.com/mail/?view=cm&fs=1&to=contact@inventacore.org&su=Project%20Inquiry%20-%20InventaCore&body=Hi%20InventaCore%20Team%2C%0A%0AI%20am%20interested%20in%20your%20services.%0A%0AProject%20details%3A%0A%0AName%3A%20%0ACompany%3A%20%0AService%20Needed%3A%20%0ABudget%3A%20%0A%0ALooking%20forward%20to%20hearing%20from%20you.';

export function EmailLinkButton({
  children,
  className,
  variant = 'outline',
  size = 'default',
  icon,
}: EmailLinkButtonProps) {
  return (
    <a
      href={GMAIL_COMPOSE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(buttonVariants({ variant, size }), className)}
    >
      {icon}
      {children}
    </a>
  );
}
