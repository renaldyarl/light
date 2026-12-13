import { nationalStat } from '../../data/content';
import { useCountUp } from '../../hooks/useCountUp';
import { useInView } from '../../hooks/useInView';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { Reveal } from '../ui/Reveal';

export function NationalStat() {
  const { ref, inView } = useInView<HTMLParagraphElement>(0.4);
  const reducedMotion = usePrefersReducedMotion();
  const counted = useCountUp(nationalStat.value, inView && !reducedMotion, 1500);
  const shown = reducedMotion ? nationalStat.value : counted;
  const { text } = nationalStat;

  return (
    <section className="border-y border-white/10 bg-band py-[clamp(56px,6vw,64px)] text-white">
      <Reveal className="mx-auto flex max-w-6xl flex-wrap items-center gap-[clamp(24px,4vw,40px)] px-4 sm:px-6">
        <div className="min-w-0 flex-[5_1_300px]">
          <p
            ref={ref}
            className="font-heading text-[clamp(72px,9vw,128px)] leading-none font-black text-gold"
          >
            <span aria-hidden="true" className="tabular-nums">
              {shown}%
            </span>
            <span className="sr-only">{nationalStat.value}%</span>
          </p>
          <p className="mt-2 font-heading text-xs font-bold tracking-widest text-gold/85 uppercase">
            {nationalStat.label}
          </p>
        </div>

        <div className="flex min-w-0 flex-[7_1_420px] flex-col gap-3">
          <p className="text-[clamp(20px,2vw,24px)] leading-snug text-white/95">
            {text.before}
            <span className="underline decoration-gold decoration-2 underline-offset-4">
              {text.underline}
            </span>
            {text.middle}
            <strong>{text.strong}</strong>
            {text.after}
          </p>
          <p className="font-heading text-[clamp(18px,1.6vw,20px)] font-bold text-gold">
            {nationalStat.priority}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
