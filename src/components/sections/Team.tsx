import { team } from '../../data/content';
import { Eyebrow } from '../ui/Eyebrow';
import { Reveal } from '../ui/Reveal';

export function Team() {
  return (
    <section id="team" className="py-[clamp(64px,7vw,80px)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center">
          <Eyebrow>{team.eyebrow}</Eyebrow>
          <h2 className="mt-2 font-heading text-[clamp(24px,3.4vw,36px)] leading-[1.15] font-extrabold">
            {team.heading}
          </h2>
          <p className="mt-2 leading-[1.6] text-muted">{team.text}</p>
        </Reveal>

        <Reveal>
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-4">
            {team.members.map((member) => (
              <li
                key={member.studentId}
                className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-5 py-4"
              >
                <span className="font-heading text-sm font-bold">{member.name}</span>
                <span className="rounded-lg bg-chip px-2.5 py-1 font-mono text-xs font-semibold text-chip-fg">
                  {member.studentId}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
