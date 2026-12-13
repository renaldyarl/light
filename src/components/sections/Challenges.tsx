import { challenges } from '../../data/content';
import { cx } from '../../lib/cx';
import { toneBorderTop, toneText } from '../../lib/tones';
import { Eyebrow } from '../ui/Eyebrow';
import { Reveal } from '../ui/Reveal';

export function Challenges() {
  return (
    <section id="challenges" className="py-[clamp(48px,7vw,80px)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <Eyebrow>{challenges.eyebrow}</Eyebrow>
          <h2 className="mt-2 font-heading text-[clamp(30px,4vw,48px)] leading-[1.1] font-extrabold">
            {challenges.heading}
          </h2>
        </Reveal>

        <Reveal className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-6">
          {challenges.items.map((item) => (
            <article
              key={item.number}
              className={cx(
                'rounded-2xl border border-t-[6px] border-line bg-surface p-7 shadow-card transition duration-200 hover:-translate-y-1 hover:shadow-lift',
                toneBorderTop[item.tone],
              )}
            >
              <p
                className={cx(
                  'font-heading text-sm font-extrabold tracking-widest',
                  toneText[item.tone],
                )}
              >
                {item.number}
              </p>
              <h3 className="mt-2 mb-3 font-heading text-[clamp(20px,2vw,24px)] leading-tight font-extrabold">
                {item.title}
              </h3>
              <p className="leading-relaxed text-muted">{item.text}</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
