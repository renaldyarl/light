import { useRef, useState } from 'react';
import { involved } from '../../data/content';
import { cx } from '../../lib/cx';
import { toneBorderTop } from '../../lib/tones';
import { Button } from '../ui/Button';
import { Eyebrow } from '../ui/Eyebrow';
import { JoinModal } from '../ui/JoinModal';
import { Reveal } from '../ui/Reveal';

export function GetInvolved() {
  const [activeRole, setActiveRole] = useState<string | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const handleClose = () => {
    setActiveRole(null);
    openerRef.current?.focus();
  };

  return (
    <section id="involved" className="py-[clamp(64px,8vw,96px)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <Eyebrow>{involved.eyebrow}</Eyebrow>
          <h2 className="mt-2 mb-3 font-heading text-[clamp(30px,4vw,48px)] leading-[1.1] font-extrabold">
            {involved.heading}
          </h2>
          <p className="text-lg leading-[1.6] text-muted">{involved.text}</p>
        </Reveal>

        <Reveal className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-6">
          {involved.cards.map((card) => (
            <div
              key={card.title}
              className={cx(
                'flex flex-col justify-between rounded-2xl border border-t-[6px] border-line bg-surface p-7 shadow-card',
                toneBorderTop[card.tone],
              )}
            >
              <div>
                <h3 className="mb-2 font-heading text-xl font-extrabold">{card.title}</h3>
                <p className="mb-6 leading-[1.6] text-muted">{card.text}</p>
              </div>
              <Button
                variant={card.tone}
                effect="fade"
                fullWidth
                onClick={(event) => {
                  openerRef.current = event.currentTarget;
                  setActiveRole(card.title);
                }}
              >
                {card.button}
              </Button>
            </div>
          ))}
        </Reveal>
      </div>

      {activeRole !== null && <JoinModal role={activeRole} onClose={handleClose} />}
    </section>
  );
}
