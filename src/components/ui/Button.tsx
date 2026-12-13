import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../../lib/cx';

type ButtonVariant = 'gold' | 'outline' | 'green' | 'blue' | 'navy';
type ButtonSize = 'md' | 'lg';
/** lift: primary CTA, fade: card/modal buttons, fill: outline button fills on hover. */
type ButtonEffect = 'lift' | 'fade' | 'fill';

interface ButtonStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  effect?: ButtonEffect;
  fullWidth?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  gold: 'bg-gold text-navy',
  outline: 'border-2 border-mark text-ink',
  green: 'bg-brand-green text-white',
  blue: 'bg-royal-blue text-white',
  navy: 'bg-navy text-white',
};

const defaultEffect: Record<ButtonVariant, ButtonEffect> = {
  gold: 'lift',
  outline: 'fill',
  green: 'fade',
  blue: 'fade',
  navy: 'fade',
};

const sizeClasses: Record<ButtonSize, string> = {
  md: 'min-h-11 px-5 text-sm',
  lg: 'min-h-[52px] px-7 text-base',
};

function effectClasses(effect: ButtonEffect, size: ButtonSize): string {
  switch (effect) {
    case 'lift':
      return cx(
        size === 'lg' ? 'shadow-cta' : 'shadow-pill',
        'transition duration-200 hover:-translate-y-0.5 hover:shadow-lift',
      );
    case 'fade':
      return 'transition-opacity duration-200 hover:opacity-90';
    case 'fill':
      return 'transition-colors duration-200 hover:bg-mark hover:text-bg';
  }
}

function buttonClassName(
  { variant = 'gold', size = 'md', effect, fullWidth = false }: ButtonStyleProps,
  className?: string,
): string {
  return cx(
    'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full text-center font-heading font-bold',
    variantClasses[variant],
    sizeClasses[size],
    effectClasses(effect ?? defaultEffect[variant], size),
    fullWidth && 'w-full',
    className,
  );
}

type ButtonProps = ButtonStyleProps & ComponentPropsWithoutRef<'button'>;

export function Button({
  variant,
  size,
  effect,
  fullWidth,
  className,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClassName({ variant, size, effect, fullWidth }, className)}
      {...rest}
    />
  );
}

type ButtonLinkProps = ButtonStyleProps & ComponentPropsWithoutRef<'a'>;

export function ButtonLink({
  variant,
  size,
  effect,
  fullWidth,
  className,
  ...rest
}: ButtonLinkProps) {
  return (
    <a className={buttonClassName({ variant, size, effect, fullWidth }, className)} {...rest} />
  );
}
