'use client';

import { m, useScroll, useSpring } from 'framer-motion';

/** Thin bar at the top whose width tracks page scroll (spec Chapter 6). */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <m.div
      aria-hidden="true"
      className="no-print fixed inset-x-0 top-0 z-[120] h-[2px] origin-left bg-gradient-to-r from-white/20 via-white/90 to-white"
      style={{ scaleX }}
    />
  );
}
