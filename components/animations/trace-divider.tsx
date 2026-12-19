'use client';

import { useIntersectionOnce } from '@/hooks/use-intersection-once';
import { cn } from '@/utils/cn';

/**
 * Section divider drawn as a PCB trace — a straight run, a 45° jog and a
 * via pad — instead of a plain <hr> (spec Chapter 2: "Dividers: animated
 * vector lines, PCB inspired traces"). Draws itself once when it scrolls
 * into view. Purely decorative.
 */
export function TraceDivider({ className, flip }: { className?: string; flip?: boolean }) {
  const [ref, inView] = useIntersectionOnce<SVGSVGElement>();
  return (
    <div aria-hidden="true" className={cn('mx-auto w-full max-w-6xl px-6', className)}>
      <svg
        ref={ref}
        viewBox="0 0 1200 24"
        preserveAspectRatio="none"
        className={cn('h-6 w-full', flip && '-scale-x-100')}
        fill="none"
      >
        <path
          d="M0 18 H520 L536 6 H1140"
          stroke="rgb(255 255 255 / 0.16)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          pathLength={1}
          style={{
            strokeDasharray: 1,
            strokeDashoffset: inView ? 0 : 1,
            transition: 'stroke-dashoffset 1.6s cubic-bezier(0.65, 0, 0.35, 1)',
          }}
        />
        <circle
          cx="1150"
          cy="6"
          r="4"
          stroke="rgb(255 255 255 / 0.35)"
          vectorEffect="non-scaling-stroke"
          style={{ opacity: inView ? 1 : 0, transition: 'opacity 0.6s ease 1.4s' }}
        />
      </svg>
    </div>
  );
}
