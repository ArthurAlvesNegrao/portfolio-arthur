import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

/**
 * Card hover language shared by every clickable card (spec Chapter 6:
 * lift 8px → soft glow → border highlight). CSS-only, per the rule
 * "hover/focus → CSS, scroll/mount → Framer Motion" (review §16.1).
 * Lift is disabled under reduced motion by the global floor in globals.css.
 */
export const interactiveCardClasses =
  'group relative rounded-card border border-border bg-surface/70 transition-[transform,border-color,box-shadow,background-color] duration-500 ease-out hover:-translate-y-2 hover:border-fg/30 hover:bg-surface hover:shadow-[0_20px_60px_-20px_rgb(255_255_255/0.12)] focus-within:border-fg/30 motion-reduce:hover:translate-y-0';

export function InteractiveCard({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={cn(interactiveCardClasses, className)}>{children}</div>;
}
