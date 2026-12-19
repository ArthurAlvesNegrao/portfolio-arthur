import { useId } from 'react';
import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export interface TooltipProps {
  content: string;
  children: ReactNode;
  side?: 'top' | 'bottom';
  className?: string;
}

/**
 * CSS-only (no JS positioning library, no portal) — deliberately simple
 * per the spec's "elegant, never flashy" motion language. Uses
 * `group`/`group-hover` plus `:focus-within` so it works for keyboard
 * users, not just mouse hover.
 */
export function Tooltip({ content, children, side = 'top', className }: TooltipProps) {
  const id = useId();

  return (
    <span className={cn('group relative inline-flex', className)}>
      <span aria-describedby={id}>{children}</span>
      <span
        id={id}
        role="tooltip"
        className={cn(
          'bg-surface text-fg border-border shadow-soft pointer-events-none absolute z-50 rounded-md border px-2.5 py-1.5 text-xs whitespace-nowrap opacity-0 transition-opacity duration-300',
          'group-focus-within:opacity-100 group-hover:opacity-100',
          side === 'top'
            ? 'bottom-full left-1/2 mb-2 -translate-x-1/2'
            : 'top-full left-1/2 mt-2 -translate-x-1/2',
        )}
      >
        {content}
      </span>
    </span>
  );
}
