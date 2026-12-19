'use client';

import dynamic from 'next/dynamic';

// Code-split and client-only: the canvas never ships in the server HTML
// and never blocks first paint (architecture review §16.5).
const ParticleNetwork = dynamic(() => import('@/components/animations/particle-network'), {
  ssr: false,
});

/** Hero backdrop: technical grid + interactive particle network + vignette. */
export function HeroBackground() {
  return (
    <div aria-hidden="true" className="no-print absolute inset-0 -z-10 overflow-hidden">
      <div className="bg-blueprint absolute inset-0" />
      <ParticleNetwork className="absolute inset-0 h-full w-full" />
      <div className="from-bg absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t to-transparent" />
      <div className="absolute top-1/3 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-white/[0.035] blur-3xl" />
    </div>
  );
}
