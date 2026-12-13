import type { Tone } from '../data/content';

// Full class strings so Tailwind can detect them.

export const toneBg: Record<Tone, string> = {
  green: 'bg-brand-green',
  gold: 'bg-gold',
  blue: 'bg-royal-blue',
  red: 'bg-brand-red',
};

/** Text colour for figures; gold and blue switch shade in dark mode. */
export const toneText: Record<Tone, string> = {
  green: 'text-brand-green',
  gold: 'text-gold-text',
  blue: 'text-blue-text',
  red: 'text-brand-red',
};

export const toneBorderTop: Record<Tone, string> = {
  green: 'border-t-brand-green',
  gold: 'border-t-gold',
  blue: 'border-t-royal-blue',
  red: 'border-t-brand-red',
};

export const toneBorderLeft: Record<Tone, string> = {
  green: 'border-l-brand-green',
  gold: 'border-l-gold',
  blue: 'border-l-royal-blue',
  red: 'border-l-brand-red',
};
