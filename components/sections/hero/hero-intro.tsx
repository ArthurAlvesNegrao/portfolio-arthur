'use client';

import { useState } from 'react';
import { m } from 'framer-motion';
import type { ReactNode } from 'react';

/**
 * Orchestrates the hero entrance (spec Chapter 6: greeting → name →
 * subtitle → buttons → portrait → scroll cue, ~3 s total). On the first
 * visit of a session it waits for the CSS intro sequence to finish.
 *
 * Above-the-fold text is never hidden (no opacity 0): it only slides
 * into place, so the browser can paint it — and record Largest
 * Contentful Paint — on the very first frame. Measured: hiding hero text
 * behind an entrance fade pushed mobile LCP to ~10 s (see CHANGELOG).
 */
export function HeroStep({
  children,
  step,
  className,
}: {
  children: ReactNode;
  step: number;
  className?: string;
}) {
  // Read once on the client: the inline <head> script has already decided
  // whether the intro plays. On the server `base` is null and the element
  // renders in its `initial` state, so hydration output is identical.
  const [base] = useState<number | null>(() => {
    if (typeof document === 'undefined') return null;
    const skipped = document.documentElement.dataset.intro === 'skip';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return skipped || reduced ? 0.1 : 1.35;
  });

  return (
    <m.div
      className={className}
      data-reveal=""
      initial={{ y: 18 }}
      animate={base === null ? undefined : { y: 0 }}
      transition={{ duration: 0.9, delay: (base ?? 0) + step * 0.18, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
