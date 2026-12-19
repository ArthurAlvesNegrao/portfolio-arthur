import { cn } from '@/utils/cn';

export interface ProgressBarProps {
  /** 0-100 */
  value: number;
  className?: string;
  trackClassName?: string;
  fillClassName?: string;
  'aria-label'?: string;
}

/**
 * Presentational only — renders the fill at `value` immediately. The
 * "animate from 0 on scroll into view, once" behavior (spec Chapter 6) is
 * added by wrapping this with `useIntersectionOnce` in the Motion
 * Infrastructure milestone; this primitive has no scroll/animation logic
 * of its own so it stays reusable outside of scroll contexts too.
 */
export function ProgressBar({
  value,
  className,
  trackClassName,
  fillClassName,
  'aria-label': ariaLabel,
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={ariaLabel}
      className={cn(
        'bg-border/60 h-2 w-full overflow-hidden rounded-full',
        trackClassName,
        className,
      )}
    >
      <div
        className={cn(
          'bg-accent h-full rounded-full transition-[width] duration-[1200ms] ease-out',
          fillClassName,
        )}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
