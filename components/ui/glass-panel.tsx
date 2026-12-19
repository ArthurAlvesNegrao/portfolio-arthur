import type { HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

export type GlassPanelProps = HTMLAttributes<HTMLDivElement>;

/**
 * Spec Chapter 2: glassmorphism reserved for Navbar, floating cards, resume
 * preview, project preview, contact card — "avoid excessive blur". Kept as
 * its own primitive rather than a Card variant since it composites onto
 * arbitrary backgrounds (the animated hero background, page scroll), not
 * just the flat surface color.
 */
export function GlassPanel({ className, children, ...props }: GlassPanelProps) {
  return (
    <div
      className={cn(
        'rounded-float border-border/60 border bg-white/[0.04] backdrop-blur-md',
        'shadow-soft',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
