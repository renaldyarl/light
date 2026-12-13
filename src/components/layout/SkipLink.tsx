import { skipLink } from '../../data/content';

export function SkipLink() {
  return (
    <a
      href={skipLink.href}
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-full focus:bg-gold focus:px-5 focus:font-heading focus:text-sm focus:font-bold focus:text-navy"
    >
      {skipLink.label}
    </a>
  );
}
