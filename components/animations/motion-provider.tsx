'use client';

import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import type { ReactNode } from 'react';

/**
 * Root motion context.
 *
 * - LazyMotion + domAnimation ships only the animation features this site
 *   uses (fades, slides, transforms) instead of the full Framer bundle
 *   (architecture review §16.5). `strict` makes any accidental use of the
 *   heavy `motion.*` components a runtime error — components use `m.*`.
 * - reducedMotion="user" makes every Framer animation honor the OS
 *   "reduce motion" setting automatically (transforms are skipped).
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
