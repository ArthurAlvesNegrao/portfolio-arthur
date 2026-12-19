'use client';

import { ProgressBar } from '@/components/ui/progress-bar';
import { useIntersectionOnce } from '@/hooks/use-intersection-once';

// Static class names so Tailwind can see them (spec: 100 ms stagger).
const STAGGER = [
  'delay-0',
  'delay-100',
  'delay-200',
  'delay-300',
  'delay-[400ms]',
  'delay-500',
  'delay-[600ms]',
  'delay-700',
];

/**
 * Skill bar that fills from 0 when scrolled into view (spec Chapter 6:
 * 1200 ms fill, staggered 100 ms). ProgressBar stays presentational; this
 * wrapper only decides *when* the value is applied.
 */
export function SkillMeter({
  name,
  level,
  index = 0,
}: {
  name: string;
  level: number;
  index?: number;
}) {
  const [ref, inView] = useIntersectionOnce<HTMLDivElement>();
  return (
    <div ref={ref}>
      <div className="mb-2 flex items-baseline justify-between">
        <span className="text-fg text-sm font-medium">{name}</span>
        <span className="text-fg-muted font-mono text-xs">{level}%</span>
      </div>
      <ProgressBar
        value={inView ? level : 0}
        aria-label={`${name}: self-assessed ${level}%`}
        trackClassName="h-1.5 bg-border/60"
        fillClassName={`bg-gradient-to-r from-fg/50 to-fg ${STAGGER[Math.min(index, STAGGER.length - 1)]}`}
      />
    </div>
  );
}
