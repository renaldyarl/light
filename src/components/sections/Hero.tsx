import { hero } from '../../data/content';
import { LightEmblem } from '../brand/LightEmblem';
import { ButtonLink } from '../ui/Button';

// Above the fold, so no <Reveal>: it would delay the largest contentful paint.
export function Hero() {
  return (
    <section className="relative overflow-hidden py-[clamp(48px,7vw,80px)]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-10 px-4 sm:px-6">
        <div className="flex min-w-0 flex-[7_1_520px] flex-col items-start gap-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-green/25 bg-brand-green/10 px-3.5 py-1.5 font-heading text-xs font-bold tracking-[0.05em] text-brand-green uppercase">
            <span
              aria-hidden="true"
              className="size-2 shrink-0 rounded-full bg-brand-green motion-safe:animate-pulse"
            />
            {hero.eyebrow}
          </p>

          <h1 className="font-heading text-[clamp(36px,4.6vw,58px)] leading-[1.12] font-extrabold tracking-tight">
            {hero.heading.before}
            <span className="relative inline-block text-gold">
              {hero.heading.highlight}
              {/* Absolute, so the SVG's 120px intrinsic width never widens the word on small screens. */}
              <svg
                viewBox="0 0 120 10"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute top-full left-0 -mt-1 h-2.5 w-full text-gold/60"
              >
                <path
                  d="M2 7 Q60 1 118 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={4}
                  strokeLinecap="round"
                />
              </svg>
            </span>
            {hero.heading.after}
          </h1>

          <p className="max-w-2xl text-[clamp(18px,1.6vw,20px)] leading-relaxed text-muted">
            {hero.body}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <ButtonLink href={hero.primaryCta.href} size="lg">
              {hero.primaryCta.label}
            </ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="outline" size="lg">
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>

        <div className="flex min-w-0 flex-[5_1_320px] justify-center">
          <div className="w-full max-w-[430px] p-4">
            <LightEmblem title={hero.emblemLabel} className="block h-auto w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
