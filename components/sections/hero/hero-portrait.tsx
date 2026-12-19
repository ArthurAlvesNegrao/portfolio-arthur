'use client';

import { useEffect, useRef } from 'react';
import type { MediaAsset } from '@/types/content';
import { PlaceholderImage } from '@/components/ui/placeholder-image';
import { useFinePointer, useReducedMotion } from '@/hooks/use-reduced-motion';

/**
 * Portrait with soft mouse parallax (desktop, fine pointer, motion OK only)
 * and a subtle floating loop — transform-only, rAF-batched (review §16.5).
 */
export function HeroPortrait({ image }: { image: MediaAsset }) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !fine || reduced) return;
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const x = (event.clientX / window.innerWidth - 0.5) * 14;
        const y = (event.clientY / window.innerHeight - 0.5) * 14;
        node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [fine, reduced]);

  return (
    <div ref={ref} className="transition-transform duration-700 ease-out will-change-transform">
      <div className="animate-float relative">
        <div
          aria-hidden="true"
          className="border-border absolute -inset-3 rounded-[30px] border border-dashed"
        />
        <div
          aria-hidden="true"
          className="absolute -inset-px rounded-[23px] bg-gradient-to-b from-white/25 to-transparent"
        />
        <PlaceholderImage
          asset={image}
          width={4}
          height={5}
          kind="portrait"
          priority
          sizes="(min-width: 1024px) 420px, 80vw"
          className="bg-surface relative w-full shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)]"
        />
        <span className="border-border bg-bg/80 text-fg-secondary absolute -bottom-4 left-6 rounded-full border px-3 py-1.5 font-mono text-[11px] backdrop-blur-md">
          <span
            aria-hidden="true"
            className="bg-success mr-2 inline-block h-1.5 w-1.5 rounded-full align-middle"
          />
          Campinas, SP · Brazil
        </span>
      </div>
    </div>
  );
}
