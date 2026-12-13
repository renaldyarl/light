import type { Insight } from '../../data/content';
import { cx } from '../../lib/cx';
import { toneBorderLeft, toneText } from '../../lib/tones';

export function InsightCard({ tone, figure, text, highlight }: Insight) {
  return (
    <div
      className={cx(
        'rounded-2xl border border-l-8 border-line bg-surface p-5 shadow-card',
        toneBorderLeft[tone],
      )}
    >
      <p className={cx('font-heading text-3xl font-black', toneText[tone])}>{figure}</p>
      <p className="mt-1 font-heading text-sm leading-[1.45] font-bold">
        {text}
        {highlight && (
          <>
            {' '}
            <span className="text-brand-green">{highlight}</span>
          </>
        )}
      </p>
    </div>
  );
}
