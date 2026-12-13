import { cx } from '../../lib/cx';

const RAYS = [
  '352,100 335,255 373,255',
  '218,140 261,286 285,276',
  '490,135 425,275 449,285',
  '120,215 199,328 217,312',
  '590,215 495,310 513,326',
  '60,315 154,385 166,367',
  '655,318 549,369 561,388',
  '50,412 132,445 138,425',
  '648,418 576,426 582,446',
];

interface LightEmblemProps {
  className?: string;
  /** Accessible name. Without it the emblem is decorative. */
  title?: string;
  animated?: boolean;
}

/** Three children rising from an open book beneath a rising sun. */
export function LightEmblem({ className, title, animated = true }: LightEmblemProps) {
  return (
    <svg
      viewBox="30 90 650 580"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <g className={cx('fill-gold', animated && 'emblem-rays')}>
        {RAYS.map((points, index) => (
          <polygon
            key={points}
            points={points}
            style={animated ? { animationDelay: `${index * 0.25}s` } : undefined}
          />
        ))}
      </g>
      <path
        d="M136 470A222 222 0 0 1 578 470"
        fill="none"
        strokeWidth={18}
        className="stroke-gold"
      />
      {/* Open book and centre child follow the theme (navy / light blue). */}
      <g className="fill-mark transition-[fill] duration-300">
        <path d="M38 610C120 590 230 600 357 658C480 600 590 590 668 610L640 574C560 550 440 562 357 614C270 562 150 550 70 574Z" />
        <path d="M88 545L108 516C200 506 290 530 357 596C420 530 510 506 604 516L626 545C520 530 430 552 357 604C285 552 190 530 88 545Z" />
        <circle cx="357" cy="370" r="30" />
        <path d="M243 360C290 380 335 410 357 440C380 410 425 380 472 360C440 420 400 480 357 592C315 480 275 420 243 360Z" />
      </g>
      <g className="fill-gold">
        <circle cx="237" cy="428" r="22" />
        <path d="M165 438C205 450 235 470 250 490C262 470 275 440 292 420C275 445 262 485 255 528C240 490 205 455 165 438Z" />
      </g>
      <g className="fill-brand-green">
        <circle cx="481" cy="425" r="22" />
        <path d="M424 420C440 450 460 470 475 485C490 460 520 445 552 438C520 452 490 482 468 528C450 482 440 450 424 420Z" />
      </g>
    </svg>
  );
}
