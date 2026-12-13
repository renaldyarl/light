import { footer } from '../../data/content';
import { LightEmblem } from '../brand/LightEmblem';

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-3 rounded-lg">
          <LightEmblem className="h-10 w-11 shrink-0" />
          <span className="flex flex-col">
            <span className="font-heading text-xl font-extrabold tracking-wide">{footer.name}</span>
            <span className="font-heading text-xs font-medium text-muted">{footer.fullName}</span>
          </span>
        </a>
        <div className="text-xs leading-[1.6] text-muted">
          <p>{footer.tagline}</p>
          <p>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
