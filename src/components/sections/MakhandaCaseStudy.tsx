import { makhanda } from '../../data/content';
import { useInView } from '../../hooks/useInView';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { Eyebrow } from '../ui/Eyebrow';
import { InsightCard } from '../ui/InsightCard';
import { ProgressBar } from '../ui/ProgressBar';
import { Reveal } from '../ui/Reveal';

export function MakhandaCaseStudy() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25);
  const reducedMotion = usePrefersReducedMotion();
  const { chart } = makhanda;

  return (
    <section id="makhanda" className="py-[clamp(64px,8vw,96px)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-3xl">
          <Eyebrow>{makhanda.eyebrow}</Eyebrow>
          <h2 className="mt-2 mb-4 font-heading text-[clamp(30px,4vw,48px)] leading-[1.1] font-extrabold">
            {makhanda.heading.before}
            <span className="highlight-gold px-1">{makhanda.heading.highlight}</span>
          </h2>
          <p className="text-lg leading-[1.6] text-muted">{makhanda.body}</p>
        </Reveal>

        <Reveal className="mt-12 flex flex-wrap items-start gap-8">
          <div
            ref={ref}
            className="min-w-0 flex-[7_1_480px] rounded-3xl border border-line bg-surface p-[clamp(24px,3vw,32px)] shadow-card"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-heading text-[clamp(20px,2vw,24px)] font-extrabold">
                {chart.title}
              </h3>
              <span className="rounded-full bg-chip px-3 py-1 font-heading text-xs font-bold text-chip-fg">
                {chart.badge}
              </span>
            </div>
            <ul className="flex flex-col gap-6">
              {chart.bars.map((bar) => (
                <li key={bar.label}>
                  <ProgressBar {...bar} grown={inView || reducedMotion} />
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-line pt-4 text-xs leading-normal text-muted">
              {chart.sources}
            </p>
          </div>

          <div className="flex min-w-0 flex-[5_1_320px] flex-col gap-4">
            <p className="font-heading text-xs font-extrabold tracking-widest text-muted uppercase">
              {makhanda.insightsLabel}
            </p>
            {makhanda.insights.map((insight) => (
              <InsightCard key={insight.figure} {...insight} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
