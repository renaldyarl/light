import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';

const trackingClasses = {
  section: 'tracking-[0.16em]',
  card: 'tracking-[0.18em]',
  modal: 'tracking-widest',
} as const;

interface EyebrowProps {
  children: ReactNode;
  tone?: 'green' | 'gold';
  tracking?: keyof typeof trackingClasses;
  className?: string;
}

/** Small uppercase label above a heading. */
export function Eyebrow({
  children,
  tone = 'green',
  tracking = 'section',
  className,
}: EyebrowProps) {
  return (
    <p
      className={cx(
        'font-heading text-xs font-extrabold uppercase',
        tone === 'gold' ? 'text-gold' : 'text-brand-green',
        trackingClasses[tracking],
        className,
      )}
    >
      {children}
    </p>
  );
}
