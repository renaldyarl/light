import { mission } from '../../data/content';
import { cx } from '../../lib/cx';
import { Eyebrow } from '../ui/Eyebrow';
import { Reveal } from '../ui/Reveal';

export function Mission() {
  const { card } = mission;

  return (
    <section id="mission" className="border-t border-line py-[clamp(48px,7vw,80px)]">
      <Reveal className="mx-auto flex max-w-6xl flex-wrap items-center gap-10 px-4 sm:px-6">
        <div className="flex min-w-0 flex-[7_1_480px] flex-col gap-5">
          <Eyebrow>{mission.eyebrow}</Eyebrow>
          <h2 className="font-heading text-[clamp(30px,4vw,48px)] leading-[1.2] font-extrabold">
            {mission.heading}
          </h2>
          <p className="text-[clamp(18px,1.6vw,20px)] leading-relaxed">{mission.lead}</p>
          <p className="text-[clamp(16px,1.4vw,18px)] leading-relaxed text-muted">{mission.body}</p>
        </div>

        {/* Always navy, in dark mode too. */}
        <div className="relative min-w-0 flex-[5_1_320px] overflow-hidden rounded-3xl bg-navy p-[clamp(28px,3vw,36px)] text-white shadow-navy">
          <div
            aria-hidden="true"
            className="absolute -right-8 -bottom-8 size-40 rounded-full bg-gold/15"
          />
          <Eyebrow tone="gold" tracking="card">
            {card.eyebrow}
          </Eyebrow>
          <h3 className="mt-2 mb-4 font-heading text-2xl leading-[1.3] font-bold">
            {card.heading}
          </h3>
          <p className="mb-6 leading-relaxed text-white/85">{card.text}</p>
          <ul className="relative flex flex-col gap-2.5 font-heading text-sm font-semibold">
            {card.bullets.map((bullet, index) => (
              <li key={bullet} className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className={cx(
                    'size-2.5 shrink-0 rounded-full',
                    index % 2 === 0 ? 'bg-gold' : 'bg-brand-green',
                  )}
                />
                {bullet}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
