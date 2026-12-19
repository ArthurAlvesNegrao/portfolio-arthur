'use client';

import { m } from 'framer-motion';
import type { ReactNode } from 'react';
import { useIntersectionOnce } from '@/hooks/use-intersection-once';
import { cn } from '@/utils/cn';

export type RevealEffect = 'fade' | 'up' | 'blur' | 'scale';

const hidden: Record<RevealEffect, Record<string, number | string>> = {
  fade: { opacity: 0 },
  up: { opacity: 0, y: 24 },
  blur: { opacity: 0, y: 12, filter: 'blur(8px)' },
  scale: { opacity: 0, scale: 0.96 },
};

const shown = { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' };

export interface RevealProps {
  children: ReactNode;
  effect?: RevealEffect;
  /** Seconds. Use small increments (0.08) to stagger siblings. */
  delay?: number;
  className?: string;
}

/**
 * Scroll-reveal wrapper. Animates opacity/transform only — the content is
 * real HTML from the first byte and never leaves the accessibility tree
 * (architecture review §16.6/§16.7). Runs once per element.
 */
export function Reveal({ children, effect = 'up', delay = 0, className }: RevealProps) {
  const [ref, inView] = useIntersectionOnce<HTMLDivElement>();

  return (
    <m.div
      ref={ref}
      data-reveal=""
      className={cn(className)}
      initial={hidden[effect]}
      animate={inView ? shown : hidden[effect]}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
