'use client';

import { useEffect, useState } from 'react';
import { useIntersectionOnce } from '@/hooks/use-intersection-once';
import { useReducedMotion } from '@/hooks/use-reduced-motion';

/**
 * Animated statistic (spec Chapter 6: counters animate from 0 to the
 * final value, only once). Only small integers count up — years and
 * words ("2024", "Pirelli") render as-is, since counting to a year reads
 * as a gimmick rather than information.
 */
export function Counter({ value, durationMs = 1200 }: { value: string; durationMs?: number }) {
  const [ref, inView] = useIntersectionOnce<HTMLSpanElement>();
  const reduced = useReducedMotion();
  const target = /^\d+$/.test(value) && Number(value) < 1000 ? Number(value) : null;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (target === null || !inView || reduced) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(eased * target));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target, durationMs, reduced]);

  const display = target === null ? value : inView && !reduced ? String(current) : String(target);

  return (
    <span ref={ref}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
