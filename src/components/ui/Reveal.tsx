import type { ReactNode } from 'react';
import { useInView } from '../../hooks/useInView';
import { cx } from '../../lib/cx';

interface RevealProps {
  children: ReactNode;
  className?: string;
}

/** Fades a block in and up once it scrolls into view. Reduced motion is handled in CSS. */
export function Reveal({ children, className }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>(0.12);

  return (
    <div ref={ref} className={cx('reveal', inView && 'is-visible', className)}>
      {children}
    </div>
  );
}
