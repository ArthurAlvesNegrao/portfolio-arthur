import { forwardRef } from 'react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import Link from 'next/link';
import { cn } from '@/utils/cn';

/**
 * Spec Chapter 2 defines three button types: Primary (filled, white bg,
 * black text), Secondary (transparent, white outline), Icon (circular,
 * glass effect). A fourth, `ghost`, is a quiet text-style action for
 * tertiary CTAs so they don't compete with the primary one.
 */
export type ButtonVariant = 'primary' | 'secondary' | 'icon' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-fg text-bg hover:bg-accent shadow-[0_0_0_1px_rgb(255_255_255/0.1)]',
  secondary: 'bg-transparent text-fg border border-fg/30 hover:border-fg hover:bg-fg hover:text-bg',
  icon: 'rounded-full bg-surface/60 backdrop-blur-md border border-border text-fg hover:bg-surface hover:border-fg/40',
  ghost: 'bg-transparent text-fg-secondary hover:text-fg',
};

const sizeClasses: Record<ButtonVariant, Record<ButtonSize, string>> = {
  primary: { sm: 'px-4 py-2 text-sm', md: 'px-6 py-3 text-sm', lg: 'px-7 py-3.5 text-base' },
  secondary: { sm: 'px-4 py-2 text-sm', md: 'px-6 py-3 text-sm', lg: 'px-7 py-3.5 text-base' },
  icon: { sm: 'h-9 w-9', md: 'h-11 w-11', lg: 'h-14 w-14' },
  ghost: { sm: 'px-2 py-2 text-sm', md: 'px-3 py-3 text-sm', lg: 'px-4 py-3.5 text-base' },
};

/**
 * Shared class builder so <button>, internal <Link> and external <a>
 * actions all look identical. `group` lets icons inside slide on hover
 * (spec Chapter 6: "Arrow icon slides").
 */
export function buttonClasses(variant: ButtonVariant = 'primary', size: ButtonSize = 'md') {
  return cn(
    'group rounded-button inline-flex items-center justify-center gap-2 font-medium select-none',
    'transition-[color,background-color,border-color,transform] duration-300 ease-out active:scale-[0.97]',
    'focus-visible:ring-fg focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-bg focus-visible:outline-none',
    'disabled:pointer-events-none disabled:opacity-40',
    variantClasses[variant],
    sizeClasses[variant][size],
    variant === 'icon' && 'rounded-full',
  );
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

/** Base button primitive. Icon-only buttons must receive `aria-label`. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, children, type = 'button', ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(buttonClasses(variant, size), className)}
      {...props}
    >
      {children}
    </button>
  ),
);
Button.displayName = 'Button';

export interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Opens in a new tab with safe rel attributes. Implied for http(s) URLs. */
  external?: boolean;
}

/**
 * A link styled as a button. Internal routes use next/link (basePath and
 * prefetching handled automatically); external URLs and in-page anchors
 * use a plain <a>.
 */
export function ButtonLink({
  href,
  variant = 'primary',
  size = 'md',
  external,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  const classes = cn(buttonClasses(variant, size), className);
  const isExternal = external ?? /^https?:\/\//.test(href);

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...props}>
        {children}
      </a>
    );
  }
  if (href.startsWith('#') || href.startsWith('mailto:') || props.download !== undefined) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
