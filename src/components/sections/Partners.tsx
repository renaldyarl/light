import { partners } from '../../data/content';
import { Eyebrow } from '../ui/Eyebrow';
import { Reveal } from '../ui/Reveal';

export function Partners() {
  return (
    <section id="partners" className="py-[clamp(40px,5vw,64px)]">
      <Reveal className="mx-auto max-w-6xl px-4 sm:px-6">
        <Eyebrow>{partners.eyebrow}</Eyebrow>
        <h2 className="mt-2 mb-3 font-heading text-[clamp(30px,3.4vw,36px)] leading-[1.1] font-extrabold">
          {partners.heading}
        </h2>
        <p className="max-w-3xl text-lg leading-[1.6] text-muted">{partners.text}</p>
        <ul className="mt-6 flex flex-wrap gap-3 font-heading text-sm font-semibold">
          {partners.chips.map((chip) => (
            <li key={chip} className="rounded-full border border-line bg-surface px-5 py-2.5">
              {chip}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
