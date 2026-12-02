import { AlertIcon } from './icons';

interface AlertBannerProps {
  message: string;
  variant?: 'red' | 'amber' | 'green' | 'blue';
  className?: string;
}

const VARIANTS = {
  red:   'bg-surface   border-deadline   text-deadline      ',
  amber: 'bg-surface border-moving text-moving',
  green: 'bg-surface border-rule text-ink',
  blue:  'bg-surface  border-rule  text-ink   ',
};

// Warning variants lead with the line alert icon; green/blue read as success/info, so no icon.
const WARNS = new Set(['red', 'amber']);

export function AlertBanner({ message, variant = 'amber', className = '' }: AlertBannerProps) {
  return (
    <div className={`flex items-start gap-2 border rounded-lg p-3 text-sm ${VARIANTS[variant]} ${className}`}>
      {WARNS.has(variant) && <AlertIcon className="text-base shrink-0 mt-0.5" />}
      <span>{message}</span>
    </div>
  );
}
