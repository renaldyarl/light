import type { Tone } from '../../data/content';
import { cx } from '../../lib/cx';
import { toneBg, toneText } from '../../lib/tones';

interface ProgressBarProps {
  label: string;
  note?: string;
  value: number;
  tone: Tone;
  /** When false the bar sits at 0 width; it grows once this turns true. */
  grown: boolean;
}

export function ProgressBar({ label, note, value, tone, grown }: ProgressBarProps) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3 font-heading font-bold">
        <span className="text-base">
          {label}
          {note && (
            <>
              {' '}
              <span className="text-xs font-semibold text-note">{note}</span>
            </>
          )}
        </span>
        <span className={cx('text-[clamp(24px,2.4vw,30px)] font-extrabold', toneText[tone])}>
          {value}%
        </span>
      </div>
      <div aria-hidden="true" className="h-4 w-full overflow-hidden rounded-full bg-track">
        <div
          className={cx(
            'h-full rounded-full transition-[width] duration-[1350ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
            toneBg[tone],
          )}
          style={{ width: grown ? `${value}%` : '0%' }}
        />
      </div>
    </div>
  );
}
