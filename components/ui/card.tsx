import type { HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Removes internal padding for cards that manage their own layout (e.g. image cards). */
  noPadding?: boolean;
}

/**
 * Base surface for every card-shaped component in the app (ProjectCard,
 * ExperienceCard, CertificateCard, etc. all compose this rather than
 * re-implementing border/radius/shadow). Hover lift/glow (spec Chapter 2
 * & 6) is added by consumers via className, not baked in here, since not
 * every card is interactive.
 */
export function Card({ noPadding, className, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'bg-surface border-border rounded-card shadow-soft border',
        !noPadding && 'p-6',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
