import { belief } from '../../data/content';
import { Reveal } from '../ui/Reveal';

export function BeliefQuote() {
  return (
    <section className="bg-band py-[clamp(64px,7vw,80px)] text-center text-white">
      <Reveal className="mx-auto max-w-4xl px-4 sm:px-6">
        <blockquote className="font-heading text-[clamp(24px,3vw,36px)] leading-snug font-bold">
          {belief.quote.before}
          <span className="text-gold">{belief.quote.highlight}</span>
          {belief.quote.after}
        </blockquote>
        <p className="mx-auto mt-6 max-w-2xl text-[clamp(16px,1.4vw,18px)] leading-[1.6] text-band-muted">
          {belief.sub}
        </p>
      </Reveal>
    </section>
  );
}
