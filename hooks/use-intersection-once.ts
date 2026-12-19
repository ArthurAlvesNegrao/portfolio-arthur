'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * The single "animate once when it scrolls into view" trigger for the
 * whole site (architecture review §16.8 — one mechanism, not a mix of
 * this and Framer's whileInView). Falls back to "visible" when
 * IntersectionObserver is unavailable so content is never stuck hidden.
 */
export function useIntersectionOnce<T extends Element>(
  options: IntersectionObserverInit = { rootMargin: '0px 0px -12% 0px', threshold: 0.05 },
) {
  const ref = useRef<T>(null);
  // Without IntersectionObserver (very old browsers), start visible.
  const [inView, setInView] = useState(
    () => typeof window !== 'undefined' && typeof IntersectionObserver === 'undefined',
  );
  const { root, rootMargin, threshold } = options;

  useEffect(() => {
    const node = ref.current;
    if (!node || inView || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { root, rootMargin, threshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [inView, root, rootMargin, threshold]);

  return [ref, inView] as const;
}
