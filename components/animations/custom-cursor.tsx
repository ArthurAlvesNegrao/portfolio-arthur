'use client';

import { useEffect, useRef } from 'react';
import { useFinePointer, useReducedMotion } from '@/hooks/use-reduced-motion';

const INTERACTIVE = 'a, button, [role="button"], summary, label, [data-cursor="hover"]';
const TEXT_FIELD = 'input, textarea, select, [contenteditable="true"]';

/**
 * Custom cursor: a small dot plus an outer ring that follows with smooth
 * interpolation and grows over interactive elements (spec Chapter 2/6).
 *
 * Deliberately simple (architecture review §16.1 — no text-label states).
 * Only active for a fine pointer without reduced motion; everyone else
 * keeps the native cursor. Keyboard focus rings are untouched — the
 * cursor is decorative and never replaces :focus-visible (§16.6).
 */
export function CustomCursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const enabled = fine && !reduced;
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.documentElement.classList.add('has-custom-cursor');
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { ...target };
    let frame = 0;
    let shown = false;

    const loop = () => {
      ringPos.x += (target.x - ringPos.x) * 0.18;
      ringPos.y += (target.y - ringPos.y) * 0.18;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)`;
      frame = requestAnimationFrame(loop);
    };

    const onMove = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      dot.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
      if (!shown) {
        shown = true;
        dot.style.opacity = '1';
        ring.style.opacity = '1';
      }
      const element = event.target instanceof Element ? event.target : null;
      const overText = Boolean(element?.closest(TEXT_FIELD));
      const overInteractive = !overText && Boolean(element?.closest(INTERACTIVE));
      ring.dataset.state = overText ? 'hidden' : overInteractive ? 'hover' : 'idle';
      dot.style.opacity = overText ? '0' : '1';
      ring.style.opacity = overText ? '0' : '1';
    };

    const onLeave = () => {
      shown = false;
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="no-print pointer-events-none fixed inset-0 z-[150]">
      <div
        ref={ringRef}
        data-state="idle"
        className="absolute top-0 left-0 h-8 w-8 rounded-full border border-white/50 opacity-0 transition-[width,height,opacity,background-color,border-color] duration-300 ease-out data-[state=hover]:h-14 data-[state=hover]:w-14 data-[state=hover]:border-white/80 data-[state=hover]:bg-white/[0.06]"
      />
      <div
        ref={dotRef}
        className="absolute top-0 left-0 h-1.5 w-1.5 rounded-full bg-white opacity-0 transition-opacity duration-200"
      />
    </div>
  );
}
